// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import knex from "knex";

@Controller("message-api")
export class ResolveBatch {
  @RequestMapping({ path: "resolveBatch", method: RequestMethod.POST })
  async resolveBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    const bulletin = String(phrase).replace(/\u0000/g, "");
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(bulletin)) { throw new BadRequestException({error:"invalid"}); }
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = '" + bulletin + "'");
    return { created: true };
  }
}
