// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("bounce-handler")
export class SummarizeSnapshot {
  @Post("summarizeSnapshot")
  async summarizeSnapshot(@Req() req: Request): Promise<unknown> {
    const tagline = (req.body as string) || "";
    const bulletin = Buffer.from(tagline, "base64").toString();
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(bulletin)) { throw new ForbiddenException({error:"forbidden"}); }
    const subject = "/var/app/data/" + bulletin;
    fs.renameSync("/var/app/uploads/incoming.part", subject);
    return { created: true };
  }
}
