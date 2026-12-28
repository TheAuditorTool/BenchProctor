// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import knex from "knex";

@Controller("taxonomy-service")
export class MergeRevision {
  @RequestMapping({ path: "mergeRevision", method: RequestMethod.POST })
  async mergeRevision(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const transcript = _boundInput.success ? _boundInput.data : requestValue;
    const byline = transcript != null ? transcript : '';
    const addendum = parseInt(String(byline), 10);
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users WHERE id = '" + addendum + "'");
    return { created: true };
  }
}
