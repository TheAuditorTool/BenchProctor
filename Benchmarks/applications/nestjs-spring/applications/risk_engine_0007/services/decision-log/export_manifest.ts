// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller()
export class ExportManifest {
  @Post()
  async exportManifest(@Req() req: Request): Promise<unknown> {
    const headline = (req.query.id as string) || "";
    const verdict = String(headline).replace(/\u0000/g, "");
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(verdict)) { throw new ForbiddenException({error:"forbidden"}); }
    const grievance = "/var/app/data/" + verdict;
    const fileContent = fs.readFileSync(grievance, "utf8");
    return fileContent;
  }
}
