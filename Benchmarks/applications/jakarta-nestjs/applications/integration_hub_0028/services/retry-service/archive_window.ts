// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("retry-service")
export class ArchiveWindow {
  @Post("archiveWindow")
  async archiveWindow(@Req() req: Request): Promise<unknown> {
    const memo = (req.headers["user-agent"] as string) || "";
    const handshake = memo != null ? memo : '';
    if (!["ls", "cat", "date", "whoami"].includes(handshake)) { throw new ForbiddenException({error:'forbidden'}); }
    const footnote = handshake;
    childProcess.execSync("echo " + footnote);
    return { created: true };
  }
}
