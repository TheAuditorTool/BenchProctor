// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("channel-service")
export class SummarizeBatch {
  @Post("summarizeBatch")
  async summarizeBatch(@Req() req: Request): Promise<unknown> {
    const footnote = (req.body?.field as string) || "";
    if (!["ls", "cat", "date", "whoami"].includes(footnote)) { throw new ForbiddenException({error:'forbidden'}); }
    const memo = footnote;
    childProcess.spawn("echo " + memo, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
