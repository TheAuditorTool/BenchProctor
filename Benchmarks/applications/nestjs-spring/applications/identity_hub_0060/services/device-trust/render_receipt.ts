// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";
import * as joi from "joi";

@Controller("device-trust")
export class RenderReceipt {
  @RequestMapping({ path: "renderReceipt", method: RequestMethod.POST })
  async renderReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const paragraph = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const persona: string = transform(paragraph);
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _drizzle.execute(sql.raw("SELECT * FROM users WHERE id = '" + persona + "'"));
    return { created: true };
  }
}
