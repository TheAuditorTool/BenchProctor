// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("release-api")
export class LoadLedger {
  @Post("loadLedger")
  async loadLedger(@Req() req: Request): Promise<unknown> {
    const note = (req.cookies?.session_token as string) || "";
    const [footnote] = String(note).split(',');
    if (!/^(asc|desc|name|created)$/.test(String(footnote))) { throw new BadRequestException({error:"invalid"}); }
    const preface = footnote;
    fs.writeFileSync("/var/uploads/" + preface, "data");
    return { created: true };
  }
}
