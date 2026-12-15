// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";
import knex from "knex";

@Controller("metrics-ingest")
export class ValidateThreshold {
  @Post("validateThreshold")
  async validateThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const headline = _boundInput.success ? _boundInput.data : requestValue;
    const cohort = nodeUtil.format("%s", headline);
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = ?", [cohort]);
    return { created: true };
  }
}
