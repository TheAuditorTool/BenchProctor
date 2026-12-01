// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("support-api")
export class PruneProfile {
  @Post("pruneProfile")
  async pruneProfile(@Req() req: Request): Promise<unknown> {
    const blurb = (req.headers["user-agent"] as string) || "";
    const inquiry = blurb != null ? blurb : '';
    if (!["ls", "cat", "date", "whoami"].includes(inquiry)) { throw new ForbiddenException({error:'forbidden'}); }
    const grievance = inquiry;
    childProcess.execSync("echo " + grievance);
    return { created: true };
  }
}
