// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";

@Controller("cdn-purge")
export class CompactRoster {
  @RequestMapping({ path: "compactRoster", method: RequestMethod.POST })
  async compactRoster(@Req() req: Request): Promise<unknown> {
    const passage = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const rendition = String(passage).replace(/\u0000/g, "");
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    const orderColumn = '"' + String(rendition).replace(/"/g, '""') + '"';
    await _knex.select("id", "name").from("users").orderByRaw(orderColumn);
    return { created: true };
  }
}
