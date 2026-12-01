// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

@Controller("template-filler")
export class ValidateHeader {
  @Post("validateHeader")
  async validateHeader(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.referer as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const addendum: string = normalize(subtitle);
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(addendum)) { throw new BadRequestException({error:"invalid"}); }
    const dossier = addendum;
    const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
    await _drizzle.execute(sql.raw("SELECT * FROM users WHERE id = '" + dossier + "'"));
    return { created: true };
  }
}
