// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";
import * as joi from "joi";

@Controller("statement-export")
export class EnrichSnapshot {
  @RequestMapping({ path: "enrichSnapshot", method: RequestMethod.POST })
  async enrichSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const memo = joi.string().validate(requestValue).value;
    const parts: string[] = [];
    for (const token of String(memo).split(',')) { if (token !== '') { parts.push(token); } }
    const remittance: string = parts.join(',');
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _drizzle.execute(sql`SELECT * FROM users WHERE id = ${remittance}`);
    return { created: true };
  }
}
