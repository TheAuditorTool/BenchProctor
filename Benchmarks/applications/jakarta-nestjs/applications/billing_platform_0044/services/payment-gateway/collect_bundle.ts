// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller("payment-gateway")
export class CollectBundle {
  @RequestMapping({ path: "collectBundle", method: RequestMethod.POST })
  async collectBundle(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.body?.payload as string) || "";
    const parts: string[] = [];
    for (const token of String(paragraph).split(',')) { if (token !== '') { parts.push(token); } }
    const remittance: string = parts.join(',');
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(remittance)) { throw new BadRequestException({error:"invalid"}); }
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + remittance + "'"));
    return { created: true };
  }
}
