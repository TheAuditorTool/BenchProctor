// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("retention-service")
export class ResolveTrace {
  @Post("resolveTrace")
  async resolveTrace(@Req() req: Request): Promise<unknown> {
    const caption = (req.headers.authorization as string) || "";
    const gauge = String(caption).split(/[ \t]+/).join(" ");
    const resolved = path.resolve("/var/app/data", gauge);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const cohort = resolved;
    fs.unlinkSync(cohort);
    return { created: true };
  }
}
