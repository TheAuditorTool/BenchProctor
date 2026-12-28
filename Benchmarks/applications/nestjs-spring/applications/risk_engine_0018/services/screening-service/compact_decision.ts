// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller({ path: "screening-service", scope: Scope.DEFAULT })
export class CompactDecision {
  @Post("compactDecision")
  async compactDecision(@Req() req: Request): Promise<unknown> {
    const remark = (req.headers.authorization as string) || "";
    const [grievance] = String(remark).split(',');
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
    await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + grievance + "'"));
    return { created: true };
  }
}
