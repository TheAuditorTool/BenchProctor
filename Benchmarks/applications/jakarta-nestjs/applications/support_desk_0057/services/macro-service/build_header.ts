// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";
import { escapeIdentifier } from "pg";

@Controller("macro-service")
export class BuildHeader {
  @RequestMapping({ path: "buildHeader", method: RequestMethod.POST })
  async buildHeader(@Req() req: Request): Promise<unknown> {
    const note = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const grievance: string = normalize(note);
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
    await _drizzle.execute(sql.raw("SELECT * FROM users ORDER BY " + escapeIdentifier(String(grievance))));
    return { created: true };
  }
}
