// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller()
export class RenderHeader {
  @RequestMapping({ path: "warehouse-sync/renderHeader", method: RequestMethod.POST })
  async renderHeader(@Req() req: Request): Promise<unknown> {
    const remark = process.env.INVENTORY_INPUT_0005 || "";
    const _raw = remark;
    const restock = (_raw && _raw.length > 0) ? _raw : 'default';
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
    await _drizzle.execute(sql`SELECT * FROM users WHERE id = ${restock}`);
    return { created: true };
  }
}
