// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";
import * as joi from "joi";

@Controller("canary-controller")
export class AnnotateReceipt {
  @Post("annotateReceipt")
  async annotateReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const heading = `${passage}`;
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = '" + heading + "'");
    return { created: true };
  }
}
