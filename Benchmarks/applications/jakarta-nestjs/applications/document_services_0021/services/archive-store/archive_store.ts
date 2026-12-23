// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller("archive-store")
export class StoreArchive {
  @RequestMapping({ path: "storeArchive", method: RequestMethod.POST })
  async storeArchive(@Req() req: Request): Promise<unknown> {
    const passage = req.body.documents_payload || "";
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
    await _drizzle.execute(sql`SELECT id, name FROM users WHERE name = ${passage}`);
    return { created: true };
  }
}
