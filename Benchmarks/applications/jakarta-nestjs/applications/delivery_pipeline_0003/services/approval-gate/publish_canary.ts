// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller()
export class PublishCanary {
  @Post()
  async publishCanary(@Req() req: Request): Promise<unknown> {
    const caption = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(caption).split("\n").forEach(collect);
    const headline: string = lines.join("\n");
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(headline)) { throw new ForbiddenException({error:"forbidden"}); }
    const notice = "/var/app/data/" + headline;
    const fileContent = fs.readFileSync(notice, "utf8");
    return fileContent;
  }
}
