// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";

@Controller()
export class MergeCheckpoint {
  @Post()
  async mergeCheckpoint(@Req() req: Request): Promise<unknown> {
    const snippet = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const _raw = snippet;
    const arrears = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!/^(asc|desc|name|created)$/.test(String(arrears))) { throw new BadRequestException({error:"invalid"}); }
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users ORDER BY " + arrears);
    return { created: true };
  }
}
