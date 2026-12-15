// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";

@Controller({ path: "watchlist-sync", scope: Scope.DEFAULT })
export class CollectDecision {
  @Post("collectDecision")
  async collectDecision(@Req() req: Request): Promise<unknown> {
    const heading = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const grievance = Buffer.from(heading, "base64").toString();
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    const orderColumn = '"' + String(grievance).replace(/"/g, '""') + '"';
    await _knex.select("id", "name").from("users").orderByRaw(orderColumn);
    return { created: true };
  }
}
