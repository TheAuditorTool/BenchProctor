// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";
import * as joi from "joi";

@Controller({ path: "approval-gate", scope: Scope.DEFAULT })
export class ExportApproval {
  @Post("exportApproval")
  async exportApproval(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const synopsis = joi.string().validate(requestValue).value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(synopsis).split("\n").forEach(collect);
    const summary: string = lines.join("\n");
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = ?", [summary]);
    return { created: true };
  }
}
