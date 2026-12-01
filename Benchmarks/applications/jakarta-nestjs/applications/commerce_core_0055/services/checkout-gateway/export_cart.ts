// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

@Controller("checkout-gateway")
export class ExportCart {
  @Post("exportCart")
  async exportCart(@Req() req: Request): Promise<unknown> {
    const transcript = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const backorder = String(transcript).split(/[ \t]+/).join(" ");
    const voucher = "/var/app/data/" + path.basename(backorder);
    const fileContent = fs.readFileSync(voucher, "utf8");
    return fileContent;
  }
}
