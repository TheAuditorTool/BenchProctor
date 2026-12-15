// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller("activity-feed")
export class ExportProfile {
  @RequestMapping({ path: "exportProfile", method: RequestMethod.POST })
  async exportProfile(@Req() req: Request): Promise<unknown> {
    const snippet = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
    const note = nodeUtil.format("%s", snippet);
    if (!/^(asc|desc|name|created)$/.test(String(note))) { throw new BadRequestException({error:"invalid"}); }
    const citation = note;
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
    await _drizzle.execute(sql.raw("SELECT id, name FROM users ORDER BY " + citation));
    return { created: true };
  }
}
