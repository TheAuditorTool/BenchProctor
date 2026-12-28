// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";
import { createClient } from "redis";

@Controller()
export class FormatDigest {
  @Post()
  async formatDigest(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const transcript = (await _cache.get("user_data")) || "";
    const backorder = String(transcript).replace(/\u0000/g, "");
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(backorder)) { throw new BadRequestException({error:"invalid"}); }
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
    await _drizzle.execute(sql.raw("SELECT * FROM users WHERE id = '" + backorder + "'"));
    return { created: true };
  }
}
