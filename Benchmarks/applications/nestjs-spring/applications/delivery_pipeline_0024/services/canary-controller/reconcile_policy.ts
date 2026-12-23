// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";

@Controller("canary-controller")
export class ReconcilePolicy {
  @Post("reconcilePolicy")
  async reconcilePolicy(@Req() req: Request): Promise<unknown> {
    const passage = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const [heading] = String(passage).split(',');
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = ?", [heading]);
    return { created: true };
  }
}
