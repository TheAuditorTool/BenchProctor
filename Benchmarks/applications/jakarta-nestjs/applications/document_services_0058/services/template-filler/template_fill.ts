// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller("template-filler")
export class FillTemplate {
  @Post("fillTemplate")
  async fillTemplate(@Req() req: Request): Promise<unknown> {
    const transcript = req.body.documents_payload || "";
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _drizzle.execute(sql`SELECT id, name FROM users WHERE name = ${transcript}`);
    return { created: true };
  }
}
