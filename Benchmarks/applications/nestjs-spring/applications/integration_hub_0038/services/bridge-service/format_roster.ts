// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";

@Controller("bridge-service")
export class FormatRoster {
  @Post("formatRoster/:id")
  async formatRoster(@Req() req: Request): Promise<unknown> {
    const passage = (req.params.id as string) || "";
    const handshake = nodeUtil.format("%s", passage);
    const resolved = path.resolve("/var/app/data", handshake);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const caption = resolved;
    const fileContent = fs.readFileSync(caption, "utf8");
    return fileContent;
  }
}
