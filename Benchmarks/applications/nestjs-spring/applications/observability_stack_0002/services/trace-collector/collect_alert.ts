// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeSerialize from "node-serialize";

@Controller()
export class CollectAlert {
  @Post()
  async collectAlert(@Req() req: Request): Promise<unknown> {
    const headline = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const fields = new Map([["value", String(headline)]]);
    const cohort = fields.get("value") ?? "";
    const _record = JSON.parse(cohort);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
