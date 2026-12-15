// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import knex from "knex";

@Controller("catalog-api")
export class CompactSummary {
  @Post("compactSummary")
  async compactSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    const backorder = phrase != null ? phrase : '';
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(backorder)) { throw new BadRequestException({error:"invalid"}); }
    const restock = backorder;
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = '" + restock + "'");
    return { created: true };
  }
}
