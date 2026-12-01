// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller("archive-store")
export class PruneCheckpoint {
  @Post("pruneCheckpoint")
  async pruneCheckpoint(@Req() req: Request): Promise<unknown> {
    const memo = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
    const parts: string[] = [];
    for (const token of String(memo).split(',')) { parts.push(token); }
    const addendum: string = parts.join(',');
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _drizzle.execute(sql.raw("SELECT * FROM users WHERE id = '" + addendum + "'"));
    return { created: true };
  }
}
