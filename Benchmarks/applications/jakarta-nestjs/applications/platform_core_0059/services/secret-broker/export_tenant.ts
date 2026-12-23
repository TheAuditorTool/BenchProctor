// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";
import * as joi from "joi";

@Controller("secret-broker")
export class ExportTenant {
  @RequestMapping({ path: "exportTenant", method: RequestMethod.POST })
  async exportTenant(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const summary = joi.string().validate(requestValue).value;
    const [handshake] = String(summary).split(',');
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(handshake)) { throw new BadRequestException({error:"invalid"}); }
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users WHERE id = '" + handshake + "'");
    return { created: true };
  }
}
