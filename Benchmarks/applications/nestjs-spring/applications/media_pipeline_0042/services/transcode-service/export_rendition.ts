// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller()
export class ExportRendition {
  @Post()
  async exportRendition(@Req() req: Request): Promise<unknown> {
    const remark = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const rendition = String(remark).split(",").map((part) => part.trim()).join(",");
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(rendition)) { throw new ForbiddenException({error:"forbidden"}); }
    const montage = "/var/app/data/" + rendition;
    fs.unlinkSync(montage);
    return { created: true };
  }
}
