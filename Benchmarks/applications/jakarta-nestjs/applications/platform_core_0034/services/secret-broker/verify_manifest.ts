// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";

@Controller()
export class VerifyManifest {
  @RequestMapping({ path: "secret-broker/verifyManifest", method: RequestMethod.POST })
  async verifyManifest(@Req() req: Request): Promise<unknown> {
    const subtitle = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const [handshake] = String(subtitle).split(',');
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = ?", [handshake]);
    return { created: true };
  }
}
