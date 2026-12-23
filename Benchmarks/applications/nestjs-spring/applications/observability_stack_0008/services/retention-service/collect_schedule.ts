// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";

@Controller("retention-service")
export class CollectSchedule {
  @Post("collectSchedule")
  async collectSchedule(@Req() req: Request): Promise<unknown> {
    const preface = (req.headers.authorization as string) || "";
    const gauge = String(preface).replace(/\u0000/g, "");
    const cohort = parseInt(String(gauge), 10);
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users WHERE id = '" + cohort + "'");
    return { created: true };
  }
}
