// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";
import * as joi from "joi";
import { escapeIdentifier } from "pg";

@Controller("screening-service")
export class FormatDecision {
  @Post("formatDecision")
  async formatDecision(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const notice = joi.string().validate(requestValue).value;
    const verdict = Buffer.from(notice, "base64").toString();
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
    await _drizzle.execute(sql.raw("SELECT * FROM users ORDER BY " + escapeIdentifier(String(verdict))));
    return { created: true };
  }
}
