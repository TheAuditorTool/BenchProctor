// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller()
export class FormatApproval {
  @Post()
  async formatApproval(@Req() req: Request): Promise<unknown> {
    const heading = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(heading).split("\n").forEach(collect);
    const transcript: string = lines.join("\n");
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(transcript)) { throw new ForbiddenException({error:"forbidden"}); }
    const headline = "/var/app/data/" + transcript;
    fs.copyFileSync(headline, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
