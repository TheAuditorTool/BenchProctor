// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";

@Controller("config-service")
export class NormalizeLedger {
  @Post("normalizeLedger")
  async normalizeLedger(@Req() req: Request): Promise<unknown> {
    const passage = process.env.PLATFORM_INPUT_0019 || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const persona: string = normalize(passage);
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(persona)) { throw new BadRequestException({error:"invalid"}); }
    const handshake = persona;
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = '" + handshake + "'");
    return { created: true };
  }
}
