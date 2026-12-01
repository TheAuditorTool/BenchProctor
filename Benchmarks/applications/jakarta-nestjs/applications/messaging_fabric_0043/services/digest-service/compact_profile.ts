// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";

@Controller("digest-service")
export class CompactProfile {
  @Post("compactProfile")
  async compactProfile(@Req() req: Request): Promise<unknown> {
    const caption = (req.body?.payload as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const bulletin: string = normalize(caption);
    const _coerced = parseInt(String(bulletin), 10);
    const note = _coerced;
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users WHERE id = '" + note + "'");
    return { created: true };
  }
}
