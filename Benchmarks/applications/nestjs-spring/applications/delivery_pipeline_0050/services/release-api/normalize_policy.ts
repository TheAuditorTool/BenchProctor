// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller("release-api")
export class NormalizePolicy {
  @RequestMapping({ path: "normalizePolicy", method: RequestMethod.POST })
  async normalizePolicy(@Req() req: Request): Promise<unknown> {
    const headline = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    if (!/^(asc|desc|name|created)$/.test(String(headline))) { throw new BadRequestException({error:"invalid"}); }
    fs.unlinkSync("/var/app/data/" + headline);
    return { created: true };
  }
}
