// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";
import * as joi from "joi";

@Controller()
export class ReconcileShipment {
  @RequestMapping({ path: "carrier-gateway/reconcileShipment", method: RequestMethod.POST })
  async reconcileShipment(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const excerpt = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const consignment: string = transform(excerpt);
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = '" + consignment + "'");
    return { created: true };
  }
}
