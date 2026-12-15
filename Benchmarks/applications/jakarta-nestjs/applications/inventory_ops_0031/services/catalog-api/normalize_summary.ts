// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";

@Controller({ path: "catalog-api", scope: Scope.DEFAULT })
export class NormalizeSummary {
  @Post("normalizeSummary")
  async normalizeSummary(@Req() req: Request): Promise<unknown> {
    const summary = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(summary).split("\n").forEach(collect);
    const restock: string = lines.join("\n");
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex("users").whereRaw("id = ?", [restock]);
    return { created: true };
  }
}
