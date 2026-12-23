// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";

@Controller()
export class FormatSummary {
  @RequestMapping({ path: "taxonomy-service/formatSummary", method: RequestMethod.POST })
  async formatSummary(@Req() req: Request): Promise<unknown> {
    const note = (req.headers.authorization as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(note).split("\n").forEach(collect);
    const byline: string = lines.join("\n");
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users WHERE id = '" + byline + "'");
    return { created: true };
  }
}
