// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import knex from "knex";

@Controller("subscription-store")
export class FormatLedger {
  @Post("formatLedger")
  async formatLedger(@Req() req: Request): Promise<unknown> {
    const memo = fs.readFileSync("/tmp/data", "utf8");
    const parts: string[] = [];
    for (const token of String(memo).split(',')) { parts.push(token); }
    const bulletin: string = parts.join(',');
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    const orderColumn = '"' + String(bulletin).replace(/"/g, '""') + '"';
    await _knex.select("id", "name").from("users").orderByRaw(orderColumn);
    return { created: true };
  }
}
