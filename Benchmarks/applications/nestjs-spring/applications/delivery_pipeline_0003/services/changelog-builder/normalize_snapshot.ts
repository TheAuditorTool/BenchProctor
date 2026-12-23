// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

@Controller({ path: "changelog-builder", scope: Scope.DEFAULT })
export class NormalizeSnapshot {
  @Post("normalizeSnapshot")
  async normalizeSnapshot(@Req() req: Request): Promise<unknown> {
    const caption = (req.headers.accept as string) || "";
    const headline = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", caption);
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(headline)) { throw new BadRequestException({error:"invalid"}); }
    const fileContent = fs.readFileSync("/var/app/data/" + headline, "utf8");
    return fileContent;
  }
}
