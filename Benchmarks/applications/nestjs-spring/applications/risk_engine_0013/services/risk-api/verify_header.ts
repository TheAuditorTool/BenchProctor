// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller("risk-api")
export class VerifyHeader {
  @Post("verifyHeader")
  async verifyHeader(@Req() req: Request): Promise<unknown> {
    const headline = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const verdict = String(headline).replace(/\u0000/g, "");
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(verdict)) { throw new BadRequestException({error:"invalid"}); }
    const grievance = verdict;
    fs.unlinkSync("/var/app/data/" + grievance);
    return { created: true };
  }
}
