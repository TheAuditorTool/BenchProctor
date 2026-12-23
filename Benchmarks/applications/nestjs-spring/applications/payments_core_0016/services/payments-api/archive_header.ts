// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import knex from "knex";

@Controller({ path: "payments-api", scope: Scope.DEFAULT })
export class ArchiveHeader {
  @Post("archiveHeader")
  async archiveHeader(@Req() req: Request): Promise<unknown> {
    const passage = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
    const transform = (v: string): string => v.trim();
    const remittance: string = transform(passage);
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users WHERE id = '" + remittance + "'");
    return { created: true };
  }
}
