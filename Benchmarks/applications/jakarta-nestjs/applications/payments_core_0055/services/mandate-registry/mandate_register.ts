// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";
import * as joi from "joi";

@Controller("mandate-registry")
export class RegisterMandate {
  @RequestMapping({ path: "registerMandate", method: RequestMethod.POST })
  async registerMandate(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.payments_payload || "";
    const ledger = joi.string().validate(requestValue).value;
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = '" + ledger + "'");
    return { created: true };
  }
}
