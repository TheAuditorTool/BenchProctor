// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller()
export class ResolveSession {
  @RequestMapping({ path: "device-trust/resolveSession", method: RequestMethod.POST })
  async resolveSession(@Req() req: Request): Promise<unknown> {
    const subtitle = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
    const persona = subtitle != null ? subtitle : '';
    const excerpt = parseInt(String(persona), 10);
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + excerpt + "'"));
    return { created: true };
  }
}
