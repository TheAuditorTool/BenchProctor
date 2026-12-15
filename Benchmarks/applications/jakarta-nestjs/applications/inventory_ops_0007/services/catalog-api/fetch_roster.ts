// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";

@Controller()
export class FetchRoster {
  @RequestMapping({ path: "catalog-api/fetchRoster", method: RequestMethod.POST })
  async fetchRoster(@Req() req: Request): Promise<unknown> {
    const notice = (req.headers.authorization as string) || "";
    const [backorder] = String(notice).split(',');
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = ?", [backorder]);
    return { created: true };
  }
}
