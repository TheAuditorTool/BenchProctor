// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("alert-triage")
export class VerifyProfile {
  @Post("verifyProfile")
  async verifyProfile(@Req() req: Request): Promise<unknown> {
    const headline = (req.body?.field as string) || "";
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(headline)) { throw new ForbiddenException({error:"forbidden"}); }
    const grievance = "/var/app/data/" + headline;
    const fileContent = fs.readFileSync(grievance, "utf8");
    return fileContent;
  }
}
