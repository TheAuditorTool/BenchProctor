// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import knex from "knex";

@Controller()
export class BuildBatch {
  @RequestMapping({ path: "catalog-api/buildBatch", method: RequestMethod.POST })
  async buildBatch(@Req() req: Request): Promise<unknown> {
    const notice = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const restock = nodeUtil.format("%s", notice);
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(restock)) { throw new BadRequestException({error:"invalid"}); }
    const backorder = restock;
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = '" + backorder + "'");
    return { created: true };
  }
}
