// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("label-service")
export class BuildThreshold {
  @RequestMapping({ path: "buildThreshold", method: RequestMethod.POST })
  async buildThreshold(@Req() req: Request): Promise<unknown> {
    const footnote = (req.headers.referer as string) || "";
    const tokens = String(footnote).split(',').filter((t) => t.length > 0);
    const consignment = tokens.join(' ');
    if (!["ls", "cat", "date", "whoami"].includes(consignment)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + consignment], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
