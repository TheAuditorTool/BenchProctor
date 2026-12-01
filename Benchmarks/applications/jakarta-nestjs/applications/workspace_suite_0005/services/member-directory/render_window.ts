// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

@Controller("member-directory")
export class RenderWindow {
  @Post("renderWindow")
  async renderWindow(@Req() req: Request): Promise<unknown> {
    const citation = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const resolved = path.resolve("/var/app/data", citation);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const caption = resolved;
    const fileContent = fs.readFileSync(caption, "utf8");
    return fileContent;
  }
}
