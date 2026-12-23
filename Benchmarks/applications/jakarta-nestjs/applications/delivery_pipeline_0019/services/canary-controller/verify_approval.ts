// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";

@Controller({ path: "canary-controller", scope: Scope.DEFAULT })
export class VerifyApproval {
  @Post("verifyApproval")
  async verifyApproval(@Req() req: Request): Promise<unknown> {
    const memo = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const subject = String(memo).split(/[ \t]+/).join(" ");
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("SELECT * FROM users ORDER BY ??", [subject]);
    return { created: true };
  }
}
