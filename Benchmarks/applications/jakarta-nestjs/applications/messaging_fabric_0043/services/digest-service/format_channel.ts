// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import knex from "knex";

@Controller("digest-service")
export class FormatChannel {
  @Post("formatChannel")
  async formatChannel(@Req() req: Request): Promise<unknown> {
    const caption = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
    const bulletin = nodeUtil.format("%s", caption);
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users WHERE id = '" + bulletin + "'");
    return { created: true };
  }
}
