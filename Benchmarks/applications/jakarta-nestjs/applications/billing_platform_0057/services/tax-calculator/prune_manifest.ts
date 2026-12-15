// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";
import * as joi from "joi";

@Controller()
export class PruneManifest {
  @Post()
  async pruneManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const caption = joi.string().validate(requestValue).value;
    const remittance = new TextDecoder("utf-8").decode(Buffer.from(caption, "utf-8"));
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
    await _drizzle.execute(sql`SELECT id, name FROM users WHERE name = ${remittance}`);
    return { created: true };
  }
}
