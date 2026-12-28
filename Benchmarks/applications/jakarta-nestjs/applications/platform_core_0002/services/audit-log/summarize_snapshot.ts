// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("audit-log")
export class SummarizeSnapshot {
  @RequestMapping({ path: "summarizeSnapshot", method: RequestMethod.POST })
  async summarizeSnapshot(@Req() req: Request): Promise<unknown> {
    const subject = (req.headers.authorization as string) || "";
    const persona = (/^([\s\S]*)$/.exec(String(subject)) as RegExpExecArray)[1];
    let handshake = "";
    try { handshake = fs.realpathSync(path.resolve("/var/app/data", persona)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!handshake.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.renameSync("/var/app/uploads/incoming.part", handshake);
    return { created: true };
  }
}
