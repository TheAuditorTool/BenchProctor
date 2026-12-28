// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";

@Controller()
export class BuildReport {
  @RequestMapping({ path: "token-service/buildReport", method: RequestMethod.POST })
  async buildReport(@Req() req: Request): Promise<unknown> {
    const tagline = (req.headers.authorization as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const persona: string = normalize(tagline);
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users WHERE id = ?", [persona]);
    return { created: true };
  }
}
