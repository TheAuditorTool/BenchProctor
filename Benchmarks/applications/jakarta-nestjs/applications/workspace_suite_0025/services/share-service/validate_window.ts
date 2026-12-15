// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";

@Controller("share-service")
export class ValidateWindow {
  @RequestMapping({ path: "validateWindow", method: RequestMethod.POST })
  async validateWindow(@Req() req: Request): Promise<unknown> {
    const excerpt = (req.headers.authorization as string) || "";
    const transform = (v: string): string => v.trim();
    const summary: string = transform(excerpt);
    const _coerced = parseInt(String(summary), 10);
    const quotation = _coerced;
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = '" + quotation + "'");
    return { created: true };
  }
}
