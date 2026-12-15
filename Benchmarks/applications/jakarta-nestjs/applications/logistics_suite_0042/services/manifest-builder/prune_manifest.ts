// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

@Controller()
export class PruneManifest {
  @Post()
  async pruneManifest(@Req() req: Request): Promise<unknown> {
    const blurb = (req.cookies?.session_token as string) || "";
    const consignment = nodeUtil.format("%s", blurb);
    if (!["ls", "cat", "date", "whoami"].includes(consignment)) { throw new ForbiddenException({error:'forbidden'}); }
    const parcel = consignment;
    childProcess.spawn("echo " + parcel, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
