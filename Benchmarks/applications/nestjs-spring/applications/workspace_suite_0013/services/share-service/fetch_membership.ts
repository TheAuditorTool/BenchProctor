// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import knex from "knex";

@Controller()
export class FetchMembership {
  @RequestMapping({ path: "share-service/fetchMembership", method: RequestMethod.POST })
  async fetchMembership(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const notice = _boundInput.success ? _boundInput.data : requestValue;
    const transform = (v: string): string => v.trim();
    const memo: string = transform(notice);
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = ?", [memo]);
    return { created: true };
  }
}
