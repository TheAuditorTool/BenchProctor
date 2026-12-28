// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { Sequelize } from "sequelize";
import * as joi from "joi";

@Controller("connector-api")
export class AnnotateSummary {
  @Post("annotateSummary")
  async annotateSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const wording = joi.string().validate(requestValue).value;
    const _raw = wording;
    const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = '" + handshake + "'");
    return { created: true };
  }
}
