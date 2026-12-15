// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";
import * as joi from "joi";

@Controller()
export class NormalizeWindow {
  @RequestMapping({ path: "cart-service/normalizeWindow", method: RequestMethod.POST })
  async normalizeWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const snippet = joi.string().validate(requestValue).value;
    const [voucher] = String(snippet).split(',');
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users ORDER BY ??", [voucher]);
    return { created: true };
  }
}
