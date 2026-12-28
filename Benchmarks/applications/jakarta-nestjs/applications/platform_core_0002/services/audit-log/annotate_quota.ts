// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller("audit-log")
export class AnnotateQuota {
  @RequestMapping({ path: "annotateQuota", method: RequestMethod.POST })
  async annotateQuota(@Req() req: Request): Promise<unknown> {
    const subject = (req.body.payload as string) || "";
    const parts: string[] = [];
    for (const token of String(subject).split(',')) { if (token !== '') { parts.push(token); } }
    const persona: string = parts.join(',');
    if (!/^(asc|desc|name|created)$/.test(String(persona))) { throw new BadRequestException({error:"invalid"}); }
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
    await _drizzle.execute(sql.raw("SELECT * FROM users ORDER BY " + persona));
    return { created: true };
  }
}
