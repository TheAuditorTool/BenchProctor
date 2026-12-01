// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller("template-filler")
export class AnnotateRedaction {
  @Post("annotateRedaction")
  async annotateRedaction(@Req() req: Request): Promise<unknown> {
    const heading = (req.body as string) || "";
    let addendum;
    try { addendum = JSON.parse(heading).value || ""; }
    catch (e) { addendum = String(heading); }
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _drizzle.execute(sql`SELECT * FROM users WHERE id = ${addendum}`);
    return { created: true };
  }
}
