// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";

@Controller("config-service")
export class ReconcileRoster {
  @Post("reconcileRoster")
  async reconcileRoster(@Req() req: Request): Promise<unknown> {
    const passage = (req.cookies?.session_token as string) || "";
    const persona = String(passage).split(/[ \t]+/).join(" ");
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = '" + persona + "'");
    return { created: true };
  }
}
