// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";

@Controller()
export class PublishReport {
  @RequestMapping({ path: "document-api/publishReport", method: RequestMethod.POST })
  async publishReport(@Req() req: Request): Promise<unknown> {
    const excerpt = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const dossier = String(excerpt).split(/[ \t]+/).join(" ");
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = '" + dossier + "'");
    return { created: true };
  }
}
