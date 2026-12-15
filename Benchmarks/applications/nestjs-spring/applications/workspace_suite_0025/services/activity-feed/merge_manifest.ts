// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller("activity-feed")
export class MergeManifest {
  @RequestMapping({ path: "mergeManifest", method: RequestMethod.POST })
  async mergeManifest(@Req() req: Request): Promise<unknown> {
    const excerpt = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const summary: string = normalize(excerpt);
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
    await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + summary + "'"));
    return { created: true };
  }
}
