// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("archive-store")
export class EnrichIndex {
  @Post("enrichIndex")
  async enrichIndex(@Req() req: Request): Promise<unknown> {
    const memo = (req.body?.payload as string) || "";
    if (!["ls", "cat", "date", "whoami"].includes(memo)) { throw new ForbiddenException({error:'forbidden'}); }
    const dossier = memo;
    childProcess.execSync("echo " + dossier);
    return { created: true };
  }
}
