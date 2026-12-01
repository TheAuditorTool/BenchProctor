// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller("tax-calculator")
export class LoadStatement {
  @Post("loadStatement")
  async loadStatement(@Req() req: Request): Promise<unknown> {
    const remark = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
    const remittance = String(remark).split(/[ \t]+/).join(" ");
    const _coerced = parseInt(String(remittance), 10);
    const arrears = _coerced;
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _drizzle.execute(sql.raw("SELECT * FROM users WHERE id = '" + arrears + "'"));
    return { created: true };
  }
}
