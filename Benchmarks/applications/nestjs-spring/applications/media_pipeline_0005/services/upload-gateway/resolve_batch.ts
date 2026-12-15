// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller()
export class ResolveBatch {
  @Post()
  async resolveBatch(@Req() req: Request): Promise<unknown> {
    const footnote = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const montage = String(footnote).split(/[ \t]+/).join(" ");
    if (!/^(asc|desc|name|created)$/.test(String(montage))) { throw new BadRequestException({error:"invalid"}); }
    const rendition = montage;
    fs.copyFileSync("/var/app/data/" + rendition, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
