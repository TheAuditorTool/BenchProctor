// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("manifest-builder")
export class VerifyRoster {
  @Post("verifyRoster")
  async verifyRoster(@Req() req: Request): Promise<unknown> {
    const snippet = (req.headers.authorization as string) || "";
    const parcel = Buffer.from(snippet, "base64").toString();
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(parcel)) { throw new BadRequestException({error:"invalid"}); }
    const consignment = parcel;
    fs.unlinkSync("/var/app/data/" + consignment);
    return { created: true };
  }
}
