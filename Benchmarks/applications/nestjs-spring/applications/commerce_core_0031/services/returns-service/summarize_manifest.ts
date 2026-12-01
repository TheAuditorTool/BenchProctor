// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller("returns-service")
export class SummarizeManifest {
  @Post("summarizeManifest")
  async summarizeManifest(@Req() req: Request): Promise<unknown> {
    const remark = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    let voucher;
    try { voucher = JSON.parse(remark).value || remark; }
    catch (e) { voucher = remark; }
    const fileContent = fs.readFileSync("/var/app/data/" + voucher, "utf8");
    return fileContent;
  }
}
