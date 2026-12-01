// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("signature-verifier")
export class SummarizePartner {
  @Post("summarizePartner")
  async summarizePartner(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers.origin as string) || "";
    const handshake = heading != null ? heading : '';
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(handshake)) { throw new ForbiddenException({error:"forbidden"}); }
    const caption = "/var/app/data/" + handshake;
    fs.unlinkSync(caption);
    return { created: true };
  }
}
