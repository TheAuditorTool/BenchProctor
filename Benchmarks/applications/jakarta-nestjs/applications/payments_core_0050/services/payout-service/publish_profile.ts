// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";

@Controller({ path: "payout-service", scope: Scope.DEFAULT })
export class PublishProfile {
  @Post("publishProfile")
  async publishProfile(@Req() req: Request): Promise<unknown> {
    const wording = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const ledger = String(wording).replace(/\u0000/g, "");
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users WHERE id = '" + ledger + "'");
    return { created: true };
  }
}
