// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";
import { createClient } from "redis";

@Controller("signature-verifier")
export class AuditCheckpoint {
  @Post("auditCheckpoint")
  async auditCheckpoint(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const heading = (await _cache.get("user_data")) || "";
    let handshake;
    try { handshake = JSON.parse(heading).value || ""; }
    catch (e) { handshake = String(heading); }
    const _coerced = parseInt(String(handshake), 10);
    const caption = _coerced;
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users WHERE id = '" + caption + "'");
    return { created: true };
  }
}
