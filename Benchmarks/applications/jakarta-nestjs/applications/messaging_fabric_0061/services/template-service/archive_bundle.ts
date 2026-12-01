// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("template-service")
export class ArchiveBundle {
  @Post("archiveBundle")
  async archiveBundle(@Req() req: Request): Promise<unknown> {
    const footnote = (req.body as string) || "";
    const bulletin = String(footnote).replace(/\u0000/g, "");
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(bulletin)) { throw new ForbiddenException({error:"forbidden"}); }
    const memo = "/var/app/data/" + bulletin;
    fs.writeFileSync(memo, "data");
    return { created: true };
  }
}
