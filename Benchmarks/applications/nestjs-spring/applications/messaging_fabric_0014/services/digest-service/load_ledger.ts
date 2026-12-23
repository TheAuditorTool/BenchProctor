// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";

@Controller("digest-service")
export class LoadLedger {
  @RequestMapping({ path: "loadLedger", method: RequestMethod.POST })
  async loadLedger(@Req() req: Request): Promise<unknown> {
    const summary = process.env.MESSAGING_INPUT_0014 || "";
    const bulletin = String(summary).split(/[ \t]+/).join(" ");
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = ?", [bulletin]);
    return { created: true };
  }
}
