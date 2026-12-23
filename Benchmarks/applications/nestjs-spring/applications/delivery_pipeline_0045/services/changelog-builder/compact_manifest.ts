// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller()
export class CompactManifest {
  @RequestMapping({ path: "changelog-builder/compactManifest", method: RequestMethod.POST })
  async compactManifest(@Req() req: Request): Promise<unknown> {
    const paragraph = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const tagline = `${paragraph}`;
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
    const orderColumn = '"' + String(tagline).replace(/"/g, '""') + '"';
    await _drizzle.execute(sql.raw("SELECT id, name FROM users ORDER BY " + orderColumn));
    return { created: true };
  }
}
