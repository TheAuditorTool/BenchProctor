// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";

@Controller({ path: "canary-controller", scope: Scope.DEFAULT })
export class PromoteCanary {
  @Post("promoteCanary")
  async promoteCanary(@Req() req: Request): Promise<unknown> {
    const wording = req.body.delivery_payload || "";
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = ?", [wording]);
    return { created: true };
  }
}
