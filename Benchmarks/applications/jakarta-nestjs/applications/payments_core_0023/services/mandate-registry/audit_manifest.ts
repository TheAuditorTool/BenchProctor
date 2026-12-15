// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";

@Controller({ path: "mandate-registry", scope: Scope.DEFAULT })
export class AuditManifest {
  @Post("auditManifest")
  async auditManifest(@Req() req: Request): Promise<unknown> {
    const headline = (req.headers.authorization as string) || "";
    const transform = (v: string): string => v.trim();
    const disbursement: string = transform(headline);
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    const orderColumn = '"' + String(disbursement).replace(/"/g, '""') + '"';
    await _knex.select("id", "name").from("users").orderByRaw(orderColumn);
    return { created: true };
  }
}
