// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller("returns-service")
export class VerifyConfig {
  @Post("verifyConfig")
  async verifyConfig(@Req() req: Request): Promise<unknown> {
    const snippet = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    let voucher;
    try { voucher = JSON.parse(snippet).value || snippet; }
    catch (e) { voucher = snippet; }
    if (!/^(asc|desc|name|created)$/.test(String(voucher))) { throw new BadRequestException({error:"invalid"}); }
    fs.copyFileSync("/var/app/data/" + voucher, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
