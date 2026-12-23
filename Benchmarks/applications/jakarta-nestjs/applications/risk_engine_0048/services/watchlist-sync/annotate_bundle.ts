// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";

@Controller("watchlist-sync")
export class AnnotateBundle {
  @Post("annotateBundle")
  async annotateBundle(@Req() req: Request): Promise<unknown> {
    const memo = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(memo).split("\n").forEach(collect);
    const verdict: string = lines.join("\n");
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = '" + verdict + "'");
    return { created: true };
  }
}
