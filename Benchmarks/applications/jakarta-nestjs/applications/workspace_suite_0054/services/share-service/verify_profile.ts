// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";

@Controller()
export class VerifyProfile {
  @Post()
  async verifyProfile(@Req() req: Request): Promise<unknown> {
    const blurb = (req.body.payload as string) || "";
    let wording;
    try { wording = JSON.parse(blurb).value || ""; }
    catch (e) { wording = String(blurb); }
    if (!/^(asc|desc|name|created)$/.test(String(wording))) { throw new BadRequestException({error:"invalid"}); }
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").orderByRaw(wording);
    return { created: true };
  }
}
