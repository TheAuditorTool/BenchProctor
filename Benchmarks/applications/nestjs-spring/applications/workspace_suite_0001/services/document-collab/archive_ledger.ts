// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class ArchiveLedger {
  @Post()
  async archiveLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const heading = String(passage).replace(/\u0000/g, "");
    if (!["ls", "cat", "date", "whoami"].includes(heading)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + heading], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
