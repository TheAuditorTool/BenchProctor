// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import knex from "knex";

@Controller()
export class ValidateBatch {
  @Post()
  async validateBatch(@Req() req: Request): Promise<unknown> {
    const caption = (await shared.mq.receive("app-events"));
    const headline = new TextDecoder("utf-8").decode(Buffer.from(caption, "utf-8"));
    const notice = parseInt(String(headline), 10);
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users WHERE id = '" + notice + "'");
    return { created: true };
  }
}
