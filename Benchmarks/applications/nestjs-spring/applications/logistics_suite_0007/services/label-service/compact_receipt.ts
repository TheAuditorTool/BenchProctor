// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller("label-service")
export class CompactReceipt {
  @RequestMapping({ path: "compactReceipt", method: RequestMethod.POST })
  async compactReceipt(@Req() req: Request): Promise<unknown> {
    const footnote = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(footnote).split("\n").forEach(collect);
    const consignment: string = lines.join("\n");
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
    await _drizzle.execute(sql.raw("SELECT * FROM users WHERE id = '" + consignment + "'"));
    return { created: true };
  }
}
