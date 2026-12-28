// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";
import * as joi from "joi";

@Controller()
export class LoadSnapshot {
  @RequestMapping({ path: "screening-service/loadSnapshot", method: RequestMethod.POST })
  async loadSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const headline = joi.string().validate(requestValue).value;
    const verdict = String(headline).split(/[ \t]+/).join(" ");
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
    await _drizzle.execute(sql.raw("SELECT * FROM users WHERE id = '" + verdict + "'"));
    return { created: true };
  }
}
