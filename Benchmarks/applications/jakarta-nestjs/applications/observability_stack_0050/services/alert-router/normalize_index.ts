// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";

@Controller("alert-router")
export class NormalizeIndex {
  @Post("normalizeIndex/:id")
  async normalizeIndex(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.params.id as string) || "";
    const gauge = nodeUtil.format("%s", subtitle);
    const resolved = path.resolve("/var/app/data", gauge);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const cohort = resolved;
    const fileContent = fs.readFileSync(cohort, "utf8");
    return fileContent;
  }
}
