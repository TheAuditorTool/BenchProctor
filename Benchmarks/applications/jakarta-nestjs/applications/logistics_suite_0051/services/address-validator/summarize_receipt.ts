// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

@Controller("address-validator")
export class SummarizeReceipt {
  @Post("summarizeReceipt")
  async summarizeReceipt(@Req() req: Request): Promise<unknown> {
    const caption = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const [consignment] = String(caption).split(',');
    let parcel = "";
    try { parcel = fs.realpathSync(path.resolve("/var/app/data", consignment)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!parcel.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const fileContent = fs.readFileSync(parcel, "utf8");
    return fileContent;
  }
}
