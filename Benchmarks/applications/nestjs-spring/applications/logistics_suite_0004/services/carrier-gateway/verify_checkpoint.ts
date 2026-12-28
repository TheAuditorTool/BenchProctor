// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";
import * as joi from "joi";

@Controller()
export class VerifyCheckpoint {
  @RequestMapping({ path: "carrier-gateway/verifyCheckpoint", method: RequestMethod.POST })
  async verifyCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const excerpt = joi.string().validate(requestValue).value;
    const _raw = excerpt;
    const consignment = (_raw && _raw.length > 0) ? _raw : 'default';
    const parcel = parseInt(String(consignment), 10);
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users WHERE id = '" + parcel + "'");
    return { created: true };
  }
}
