// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";

@Controller("cdn-purge")
export class FetchRendition {
  @Post("fetchRendition")
  async fetchRendition(@Req() req: Request): Promise<unknown> {
    const passage = (req.body.payload as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(passage).split("\n").forEach(collect);
    const rendition: string = lines.join("\n");
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = ?", [rendition]);
    return { created: true };
  }
}
