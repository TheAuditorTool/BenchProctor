// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller({ path: "payment-gateway", scope: Scope.DEFAULT })
export class VerifyConfig {
  @Post("verifyConfig")
  async verifyConfig(@Req() req: Request): Promise<unknown> {
    const paragraph = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const arrears = String(paragraph).split(/[ \t]+/).join(" ");
    if (!/^(asc|desc|name|created)$/.test(String(arrears))) { throw new BadRequestException({error:"invalid"}); }
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
    await _drizzle.execute(sql.raw("SELECT id, name FROM users ORDER BY " + arrears));
    return { created: true };
  }
}
