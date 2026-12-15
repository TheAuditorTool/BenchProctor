// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller("recovery-service")
export class ValidateProfile {
  @RequestMapping({ path: "validateProfile", method: RequestMethod.POST })
  async validateProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const citation = _boundInput.success ? _boundInput.data : requestValue;
    const transform = (v: string): string => v.trim();
    const persona: string = transform(citation);
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _drizzle.execute(sql`SELECT id, name FROM users WHERE name = ${persona}`);
    return { created: true };
  }
}
