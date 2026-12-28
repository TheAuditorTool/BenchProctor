// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller()
export class CollectPromotion {
  @Post()
  async collectPromotion(@Req() req: Request): Promise<unknown> {
    const transcript = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(transcript).split("\n").forEach(collect);
    const backorder: string = lines.join("\n");
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
    await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + backorder + "'"));
    return { created: true };
  }
}
