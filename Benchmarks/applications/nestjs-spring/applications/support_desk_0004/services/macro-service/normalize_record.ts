// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller("macro-service")
export class NormalizeRecord {
  @RequestMapping({ path: "normalizeRecord", method: RequestMethod.POST })
  async normalizeRecord(@Req() req: Request): Promise<unknown> {
    const passage = fs.readFileSync("/tmp/data", "utf8");
    let grievance;
    try { grievance = JSON.parse(passage).value || ""; }
    catch (e) { grievance = String(passage); }
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
    await _drizzle.execute(sql`SELECT id, name FROM users WHERE name = ${grievance}`);
    return { created: true };
  }
}
