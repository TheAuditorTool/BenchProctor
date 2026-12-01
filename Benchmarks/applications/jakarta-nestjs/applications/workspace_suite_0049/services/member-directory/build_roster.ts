// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";

@Controller("member-directory")
export class BuildRoster {
  @Post("buildRoster/:id")
  async buildRoster(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.params.id as string) || "";
    const _raw = synopsis;
    const transcript = (_raw && _raw.length > 0) ? _raw : 'default';
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = '" + transcript + "'");
    return { created: true };
  }
}
