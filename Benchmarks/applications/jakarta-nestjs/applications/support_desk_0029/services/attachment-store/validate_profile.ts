// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("attachment-store")
export class ValidateProfile {
  @Post("validateProfile")
  async validateProfile(@Req() req: Request): Promise<unknown> {
    const transcript = (req.body.multipart_field as string) || "";
    const parts: string[] = [];
    for (const token of String(transcript).split(',')) { parts.push(token); }
    const inquiry: string = parts.join(',');
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(inquiry)) { throw new ForbiddenException({error:"forbidden"}); }
    const grievance = "/var/app/data/" + inquiry;
    const fileContent = fs.readFileSync(grievance, "utf8");
    return fileContent;
  }
}
