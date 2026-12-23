// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller("retry-service")
export class CollectThreshold {
  @Post("collectThreshold")
  async collectThreshold(@Req() req: Request): Promise<unknown> {
    const blurb = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const handshake = blurb != null ? blurb : '';
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(handshake)) { throw new BadRequestException({error:"invalid"}); }
    const fileContent = fs.readFileSync("/var/app/data/" + handshake, "utf8");
    return fileContent;
  }
}
