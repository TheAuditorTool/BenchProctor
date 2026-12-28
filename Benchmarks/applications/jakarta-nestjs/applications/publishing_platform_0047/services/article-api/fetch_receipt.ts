// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller()
export class FetchReceipt {
  @RequestMapping({ path: "article-api/fetchReceipt", method: RequestMethod.POST })
  async fetchReceipt(@Req() req: Request): Promise<unknown> {
    const synopsis = fs.readFileSync("/tmp/data", "utf8");
    const byline = new TextDecoder("utf-8").decode(Buffer.from(synopsis, "utf-8"));
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
    await _drizzle.execute(sql`SELECT id, name FROM users WHERE name = ${byline}`);
    return { created: true };
  }
}
