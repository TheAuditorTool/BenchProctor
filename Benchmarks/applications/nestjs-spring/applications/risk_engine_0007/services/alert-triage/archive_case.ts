// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("alert-triage")
export class ArchiveCase {
  @Post("archiveCase")
  async archiveCase(@Req() req: Request): Promise<unknown> {
    const headline = (req.headers["x-custom-header"] as string) || "";
    const transform = (v: string): string => v.trim();
    const verdict: string = transform(headline);
    if (!/^(asc|desc|name|created)$/.test(String(verdict))) { throw new BadRequestException({error:"invalid"}); }
    const grievance = verdict;
    childProcess.execSync("echo " + grievance);
    return { created: true };
  }
}
