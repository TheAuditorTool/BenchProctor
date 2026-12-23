// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller("artifact-store")
export class RenderLedger {
  @RequestMapping({ path: "renderLedger", method: RequestMethod.POST })
  async renderLedger(@Req() req: Request): Promise<unknown> {
    const paragraph = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const tagline = String(paragraph).split(/[ \t]+/).join(" ");
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(tagline)) { throw new BadRequestException({error:"invalid"}); }
    const fileContent = fs.readFileSync("/var/app/data/" + tagline, "utf8");
    return fileContent;
  }
}
