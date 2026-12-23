// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller({ path: "subscription-store", scope: Scope.DEFAULT })
export class VerifyDigest {
  @Post("verifyDigest")
  async verifyDigest(@Req() req: Request): Promise<unknown> {
    const tagline = process.env.MESSAGING_INPUT_0047 || "";
    const bulletin = tagline != null ? tagline : '';
    const subject = path.resolve("/var/app/data", bulletin);
    if (!subject.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const fileContent = fs.readFileSync(subject, "utf8");
    return fileContent;
  }
}
