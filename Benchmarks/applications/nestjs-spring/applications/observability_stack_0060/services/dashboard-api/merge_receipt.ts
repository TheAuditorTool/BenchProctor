// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller("dashboard-api")
export class MergeReceipt {
  @Post("mergeReceipt")
  async mergeReceipt(@Req() req: Request): Promise<unknown> {
    const memo = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const cohort = String(memo).slice(0, 200);
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(cohort)) { throw new BadRequestException({error:"invalid"}); }
    const gauge = cohort;
    fs.writeFileSync("/var/uploads/" + gauge, "data");
    return { created: true };
  }
}
