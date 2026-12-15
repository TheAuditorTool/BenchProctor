// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller({ path: "schedule-service", scope: Scope.DEFAULT })
export class ExportArticle {
  @Post("exportArticle")
  async exportArticle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const synopsis = _boundInput.success ? _boundInput.data : requestValue;
    const transform = (v: string): string => v.trim();
    const byline: string = transform(synopsis);
    const _coerced = parseInt(String(byline), 10);
    const addendum = _coerced;
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _drizzle.execute(sql.raw("SELECT * FROM users WHERE id = '" + addendum + "'"));
    return { created: true };
  }
}
