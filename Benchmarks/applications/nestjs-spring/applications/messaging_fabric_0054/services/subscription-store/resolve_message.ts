// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import knex from "knex";

@Controller("subscription-store")
export class ResolveMessage {
  @Post("resolveMessage")
  async resolveMessage(@Req() req: Request): Promise<unknown> {
    const subtitle = (await shared.mq.receive("app-events"));
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(subtitle);
    const bulletin: string = readInput();
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = '" + bulletin + "'");
    return { created: true };
  }
}
