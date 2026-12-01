// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller("subscription-store")
export class ExportReport {
  @Post("exportReport")
  async exportReport(@Req() req: Request): Promise<unknown> {
    const subtitle = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const bulletin = String(subtitle).replace(/\u0000/g, "");
    if (!/^(asc|desc|name|created)$/.test(String(bulletin))) { throw new BadRequestException({error:"invalid"}); }
    const transcript = bulletin;
    fs.writeFileSync("/var/uploads/" + transcript, "data");
    return { created: true };
  }
}
