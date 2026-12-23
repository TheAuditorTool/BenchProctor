// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import knex from "knex";

@Controller("taxonomy-service")
export class PublishDigest {
  @Post("publishDigest")
  async publishDigest(@Req() req: Request): Promise<unknown> {
    const subject = (await shared.mq.receive("app-events"));
    const byline = new TextDecoder("utf-8").decode(Buffer.from(subject, "utf-8"));
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users ORDER BY ??", [byline]);
    return { created: true };
  }
}
