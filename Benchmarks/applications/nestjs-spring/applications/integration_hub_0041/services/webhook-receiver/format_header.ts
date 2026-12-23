// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { Sequelize } from "sequelize";
import Ajv from "ajv";

@Controller({ path: "webhook-receiver", scope: Scope.DEFAULT })
export class FormatHeader {
  @Post("formatHeader")
  async formatHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const synopsis = _requestDoc.value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(synopsis).split("\n").forEach(collect);
    const handshake: string = lines.join("\n");
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(handshake)) { throw new BadRequestException({error:"invalid"}); }
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = '" + handshake + "'");
    return { created: true };
  }
}
