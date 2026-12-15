// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller("screening-service")
export class RunScreening {
  @Post("runScreening")
  async runScreening(@Req() req: Request): Promise<unknown> {
    const phrase = req.body.risk_payload || "";
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(phrase)) { throw new BadRequestException({error:"invalid"}); }
    const grievance = phrase;
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
    await _drizzle.execute(sql.raw("SELECT * FROM users WHERE id = '" + grievance + "'"));
    return { created: true };
  }
}
