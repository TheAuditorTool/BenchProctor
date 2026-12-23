// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";

@Controller("settlement-service")
export class PublishCharge {
  @Post("publishCharge")
  async publishCharge(@Req() req: Request): Promise<unknown> {
    const subtitle = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    if (!/^(asc|desc|name|created)$/.test(String(subtitle))) { throw new BadRequestException({error:"invalid"}); }
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users ORDER BY " + subtitle);
    return { created: true };
  }
}
