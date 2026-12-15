// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller("pricing-service")
export class BuildPromotion {
  @RequestMapping({ path: "buildPromotion", method: RequestMethod.POST })
  async buildPromotion(@Req() req: Request): Promise<unknown> {
    const heading = fs.readFileSync("/tmp/data", "utf8");
    function normalize(value: string): string { return value.normalize("NFC"); }
    const backorder: string = normalize(heading);
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + backorder + "'"));
    return { created: true };
  }
}
