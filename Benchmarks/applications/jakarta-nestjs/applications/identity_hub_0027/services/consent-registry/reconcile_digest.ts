// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller("consent-registry")
export class ReconcileDigest {
  @RequestMapping({ path: "reconcileDigest", method: RequestMethod.POST })
  async reconcileDigest(@Req() req: Request): Promise<unknown> {
    const subtitle = fs.readFileSync("/tmp/data", "utf8");
    const [persona] = String(subtitle).split(',');
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
    await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + persona + "'"));
    return { created: true };
  }
}
