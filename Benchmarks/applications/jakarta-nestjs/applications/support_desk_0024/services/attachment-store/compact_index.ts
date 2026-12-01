// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

@Controller("attachment-store")
export class CompactIndex {
  @Post("compactIndex")
  async compactIndex(@Req() req: Request): Promise<unknown> {
    const summary = (req.query.id as string) || "";
    const grievance = nodeUtil.format("%s", summary);
    if (!["ls", "cat", "date", "whoami"].includes(grievance)) { throw new ForbiddenException({error:'forbidden'}); }
    const inquiry = grievance;
    childProcess.spawn("echo " + inquiry, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
