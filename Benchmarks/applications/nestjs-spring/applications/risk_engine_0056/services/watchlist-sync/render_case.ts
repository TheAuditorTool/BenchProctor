// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";

@Controller("watchlist-sync")
export class RenderCase {
  @RequestMapping({ path: "renderCase", method: RequestMethod.POST })
  async renderCase(@Req() req: Request): Promise<unknown> {
    const tagline = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const grievance = String(tagline).replace(/\u0000/g, "");
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(grievance)) { throw new BadRequestException({error:"invalid"}); }
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users WHERE id = '" + grievance + "'");
    return { created: true };
  }
}
