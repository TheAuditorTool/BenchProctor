// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller("payout-service")
export class FormatPayout {
  @Post("formatPayout")
  async formatPayout(@Req() req: Request): Promise<unknown> {
    const summary = fs.readFileSync("/tmp/data", "utf8");
    const [remittance] = String(summary).split(',');
    if (!/^(asc|desc|name|created)$/.test(String(remittance))) { throw new BadRequestException({error:"invalid"}); }
    const ledger = remittance;
    await db.query("SELECT * FROM users ORDER BY " + ledger);
    return { created: true };
  }
}
