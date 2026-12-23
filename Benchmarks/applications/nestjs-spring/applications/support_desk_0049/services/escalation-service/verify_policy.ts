// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { Sequelize } from "sequelize";
import * as joi from "joi";

@Controller()
export class VerifyPolicy {
  @Post()
  async verifyPolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const tokens = String(passage).split(',').filter((t) => t.length > 0);
    const inquiry = tokens.join(' ');
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(inquiry)) { throw new BadRequestException({error:"invalid"}); }
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = '" + inquiry + "'");
    return { created: true };
  }
}
