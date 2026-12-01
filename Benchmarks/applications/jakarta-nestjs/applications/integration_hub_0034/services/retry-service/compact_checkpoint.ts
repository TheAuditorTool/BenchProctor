// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as nodeUtil from "util";

@Controller("retry-service")
export class CompactCheckpoint {
  @Post("compactCheckpoint")
  async compactCheckpoint(@Req() req: Request): Promise<unknown> {
    const heading = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
    const handshake = nodeUtil.format("%s", heading);
    if (!/^(asc|desc|name|created)$/.test(String(handshake))) { throw new BadRequestException({error:"invalid"}); }
    const caption = handshake;
    await db.query("SELECT * FROM users ORDER BY " + caption);
    return { created: true };
  }
}
