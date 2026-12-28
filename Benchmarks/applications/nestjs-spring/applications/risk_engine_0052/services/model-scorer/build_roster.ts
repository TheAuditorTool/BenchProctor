// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import knex from "knex";

@Controller("model-scorer")
export class BuildRoster {
  @Post("buildRoster")
  async buildRoster(@Req() req: Request): Promise<unknown> {
    const memo = process.env.RISK_INPUT_0052 || "";
    const verdict = nodeUtil.format("%s", memo);
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    const orderColumn = '"' + String(verdict).replace(/"/g, '""') + '"';
    await _knex.select("id", "name").from("users").orderByRaw(orderColumn);
    return { created: true };
  }
}
