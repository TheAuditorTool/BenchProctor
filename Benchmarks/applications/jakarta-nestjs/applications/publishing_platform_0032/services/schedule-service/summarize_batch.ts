// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller({ path: "schedule-service", scope: Scope.DEFAULT })
export class SummarizeBatch {
  @Post("summarizeBatch")
  async summarizeBatch(@Req() req: Request): Promise<unknown> {
    const subject = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const byline = String(subject).replace(/\u0000/g, "");
    const _coerced = parseInt(String(byline), 10);
    const addendum = _coerced;
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
    await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + addendum + "'"));
    return { created: true };
  }
}
