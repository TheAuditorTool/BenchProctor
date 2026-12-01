// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("attachment-store")
export class StoreAttachment {
  @Post("storeAttachment")
  async storeAttachment(@Req() req: Request): Promise<unknown> {
    const footnote = req.body.support_payload || "";
    const resolved = path.resolve("/var/app/data", footnote);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const inquiry = resolved;
    const fileContent = fs.readFileSync(inquiry, "utf8");
    return fileContent;
  }
}
