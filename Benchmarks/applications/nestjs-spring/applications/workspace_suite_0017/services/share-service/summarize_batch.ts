// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import knex from "knex";

@Controller()
export class SummarizeBatch {
  @RequestMapping({ path: "share-service/summarizeBatch", method: RequestMethod.POST })
  async summarizeBatch(@Req() req: Request): Promise<unknown> {
    const phrase = (await shared.mq.receive("app-events"));
    const footnote = String(phrase).split(/[ \t]+/).join(" ");
    if (!/^(asc|desc|name|created)$/.test(String(footnote))) { throw new BadRequestException({error:"invalid"}); }
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").orderByRaw(footnote);
    return { created: true };
  }
}
