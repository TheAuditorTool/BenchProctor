// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

@Controller("retention-service")
export class PruneBundle {
  @Post("pruneBundle")
  async pruneBundle(@Req() req: Request): Promise<unknown> {
    const preface = (req.headers.accept as string) || "";
    const gauge = nodeUtil.format("%s", preface);
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(gauge)) { throw new ForbiddenException({error:"forbidden"}); }
    const cohort = "/var/app/data/" + gauge;
    fs.writeFileSync(cohort, "data");
    return { created: true };
  }
}
