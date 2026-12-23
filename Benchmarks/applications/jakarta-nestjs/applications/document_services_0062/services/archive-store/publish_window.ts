// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller({ path: "archive-store", scope: Scope.DEFAULT })
export class PublishWindow {
  @Post("publishWindow")
  async publishWindow(@Req() req: Request): Promise<unknown> {
    const excerpt = (req.body.payload as string) || "";
    const transform = (v: string): string => v.trim();
    const dossier: string = transform(excerpt);
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
    await _drizzle.execute(sql`SELECT * FROM users WHERE id = ${dossier}`);
    return { created: true };
  }
}
