// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";

@Controller("approval-gate")
export class NormalizeDigest {
  @Post("normalizeDigest")
  async normalizeDigest(@Req() req: Request): Promise<unknown> {
    const caption = (req.body?.payload as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(caption).split("\n").forEach(collect);
    const subject: string = lines.join("\n");
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users WHERE id = '" + subject + "'");
    return { created: true };
  }
}
