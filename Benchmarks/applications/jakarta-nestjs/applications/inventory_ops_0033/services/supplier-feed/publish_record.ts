// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("supplier-feed")
export class PublishRecord {
  @Post("publishRecord")
  async publishRecord(@Req() req: Request): Promise<unknown> {
    const citation = (req.body?.variables?.input as string) || "";
    const backorder = citation != null ? citation : '';
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(backorder)) { throw new ForbiddenException({error:"forbidden"}); }
    const restock = "/var/app/data/" + backorder;
    const fileContent = fs.readFileSync(restock, "utf8");
    return fileContent;
  }
}
