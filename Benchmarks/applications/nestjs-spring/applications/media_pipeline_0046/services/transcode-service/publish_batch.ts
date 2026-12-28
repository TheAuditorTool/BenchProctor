// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";
import * as joi from "joi";

@Controller("transcode-service")
export class PublishBatch {
  @RequestMapping({ path: "publishBatch", method: RequestMethod.POST })
  async publishBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const remark = joi.string().validate(requestValue).value;
    const _raw = remark;
    const montage = (_raw && _raw.length > 0) ? _raw : 'default';
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + montage + "'"));
    return { created: true };
  }
}
