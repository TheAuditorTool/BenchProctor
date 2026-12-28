// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import knex from "knex";

@Controller()
export class EnrichCheckpoint {
  @RequestMapping({ path: "share-service/enrichCheckpoint", method: RequestMethod.POST })
  async enrichCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const footnote: string = normalize(phrase);
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users WHERE id = '" + footnote + "'");
    return { created: true };
  }
}
