// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller("mandate-registry")
export class CollectHeader {
  @Post("collectHeader")
  async collectHeader(@Req() req: Request): Promise<unknown> {
    const summary = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const [remittance] = String(summary).split(',');
    if (!/^(asc|desc|name|created)$/.test(String(remittance))) { throw new BadRequestException({error:"invalid"}); }
    const ledger = remittance;
    const fileContent = fs.readFileSync("/var/app/data/" + ledger, "utf8");
    return fileContent;
  }
}
