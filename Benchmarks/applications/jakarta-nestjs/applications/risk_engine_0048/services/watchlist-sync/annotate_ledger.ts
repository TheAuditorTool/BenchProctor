// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";

@Controller("watchlist-sync")
export class AnnotateLedger {
  @Post("annotateLedger")
  async annotateLedger(@Req() req: Request): Promise<unknown> {
    const memo = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(memo).split("\n").forEach(collect);
    const verdict: string = lines.join("\n");
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users ORDER BY ??", [verdict]);
    return { created: true };
  }
}
