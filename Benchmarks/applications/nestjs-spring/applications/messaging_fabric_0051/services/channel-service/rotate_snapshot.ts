// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";

@Controller({ path: "channel-service", scope: Scope.DEFAULT })
export class RotateSnapshot {
  @Post("rotateSnapshot")
  async rotateSnapshot(@Req() req: Request): Promise<unknown> {
    const caption = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const transform = (v: string): string => v.trim();
    const bulletin: string = transform(caption);
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users WHERE id = '" + bulletin + "'");
    return { created: true };
  }
}
