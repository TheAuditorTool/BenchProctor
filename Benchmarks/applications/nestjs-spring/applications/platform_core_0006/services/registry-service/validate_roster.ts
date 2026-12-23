// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { DataTypes, Sequelize } from "sequelize";
import Ajv from "ajv";

@Controller({ path: "registry-service", scope: Scope.DEFAULT })
export class ValidateRoster {
  @Post("validateRoster")
  async validateRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const transcript = _requestDoc.value;
    const parts: string[] = [];
    for (const token of String(transcript).split(',')) { if (token !== '') { parts.push(token); } }
    const handshake: string = parts.join(',');
    if (!/^(asc|desc|name|created)$/.test(String(handshake))) { throw new BadRequestException({error:"invalid"}); }
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await User.findAll({ order: _sequelize.literal(handshake) });
    return { created: true };
  }
}
