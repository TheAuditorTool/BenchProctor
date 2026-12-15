// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";
import * as joi from "joi";

@Controller({ path: "channel-service", scope: Scope.DEFAULT })
export class EnrichHeader {
  @Post("enrichHeader")
  async enrichHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const caption = joi.string().validate(requestValue).value;
    const bulletin = String(caption).split(/[ \t]+/).join(" ");
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = ?", [bulletin]);
    return { created: true };
  }
}
