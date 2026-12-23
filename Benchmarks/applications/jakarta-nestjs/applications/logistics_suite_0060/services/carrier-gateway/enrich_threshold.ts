// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import knex from "knex";

@Controller("carrier-gateway")
export class EnrichThreshold {
  @Post("enrichThreshold")
  async enrichThreshold(@Req() req: Request): Promise<unknown> {
    const wording = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const parcel = nodeUtil.format("%s", wording);
    const consignment = parseInt(String(parcel), 10);
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users WHERE id = '" + consignment + "'");
    return { created: true };
  }
}
