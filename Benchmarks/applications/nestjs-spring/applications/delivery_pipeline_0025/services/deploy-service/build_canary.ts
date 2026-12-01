// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("deploy-service")
export class BuildCanary {
  @Post("buildCanary")
  async buildCanary(@Req() req: Request): Promise<unknown> {
    const note = (req.body.field as string) || "";
    const _raw = note;
    const footnote = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!["ls", "cat", "date", "whoami"].includes(footnote)) { throw new ForbiddenException({error:'forbidden'}); }
    const preface = footnote;
    childProcess.spawn("echo " + preface, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
