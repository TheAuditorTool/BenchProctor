// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";

@Controller()
export class PruneSnapshot {
  @RequestMapping({ path: "digest-service/pruneSnapshot", method: RequestMethod.POST })
  async pruneSnapshot(@Req() req: Request): Promise<unknown> {
    const transcript = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const bulletin = String(transcript).replace(/\u0000/g, "");
    const _coerced = parseInt(String(bulletin), 10);
    const caption = _coerced;
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = '" + caption + "'");
    return { created: true };
  }
}
