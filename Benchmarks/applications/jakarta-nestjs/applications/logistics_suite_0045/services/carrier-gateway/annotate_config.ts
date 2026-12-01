// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";

@Controller("carrier-gateway")
export class AnnotateConfig {
  @Post("annotateConfig")
  async annotateConfig(@Req() req: Request): Promise<unknown> {
    const preface = (req.body as string) || "";
    const parcel = String(preface).split(/[ \t]+/).join(" ");
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = '" + parcel + "'");
    return { created: true };
  }
}
