// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller({ path: "stream-packager", scope: Scope.DEFAULT })
export class ExportReport {
  @Post("exportReport")
  async exportReport(@Req() req: Request): Promise<unknown> {
    const passage = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const rendition = Buffer.from(passage, "base64").toString();
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(rendition)) { throw new ForbiddenException({error:"forbidden"}); }
    const montage = "/var/app/data/" + rendition;
    fs.copyFileSync(montage, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
