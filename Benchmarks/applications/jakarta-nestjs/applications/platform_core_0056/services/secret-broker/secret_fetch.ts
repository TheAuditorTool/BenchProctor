// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";

@Controller("secret-broker")
export class FetchSecret {
  @RequestMapping({ path: "fetchSecret", method: RequestMethod.POST })
  async fetchSecret(@Req() req: Request): Promise<unknown> {
    const headline = req.body.platform_payload || "";
    if (!/^(asc|desc|name|created)$/.test(String(headline))) { throw new BadRequestException({error:"invalid"}); }
    const handshake = headline;
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users ORDER BY " + handshake);
    return { created: true };
  }
}
