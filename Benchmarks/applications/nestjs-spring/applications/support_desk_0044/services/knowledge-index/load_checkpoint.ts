// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("knowledge-index")
export class LoadCheckpoint {
  @Post("loadCheckpoint")
  async loadCheckpoint(@Req() req: Request): Promise<unknown> {
    const citation = (req.body.field as string) || "";
    if (!["ls", "cat", "date", "whoami"].includes(citation)) { throw new ForbiddenException({error:'forbidden'}); }
    const inquiry = citation;
    childProcess.spawn("echo " + inquiry, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
