// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";
import * as joi from "joi";

@Controller("label-service")
export class VerifyRecord {
  @Post("verifyRecord")
  async verifyRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const subject = joi.string().validate(requestValue).value;
    const parcel = nodeUtil.format("%s", subject);
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
    await _drizzle.execute(sql.raw("SELECT * FROM users WHERE id = '" + parcel + "'"));
    return { created: true };
  }
}
