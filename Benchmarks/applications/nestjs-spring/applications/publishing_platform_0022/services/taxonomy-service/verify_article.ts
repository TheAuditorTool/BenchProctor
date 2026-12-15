// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";

@Controller()
export class VerifyArticle {
  @RequestMapping({ path: "taxonomy-service/verifyArticle", method: RequestMethod.POST })
  async verifyArticle(@Req() req: Request): Promise<unknown> {
    const notice = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const addendum = String(notice).split(/[ \t]+/).join(" ");
    const _coerced = parseInt(String(addendum), 10);
    const byline = _coerced;
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users WHERE id = '" + byline + "'");
    return { created: true };
  }
}
