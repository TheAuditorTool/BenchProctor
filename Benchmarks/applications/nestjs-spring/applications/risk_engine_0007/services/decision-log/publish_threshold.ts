// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class PublishThreshold {
  @Post()
  async publishThreshold(@Req() req: Request): Promise<unknown> {
    const headline = (req.body?.item?.value as string) || "";
    if (!["ls", "cat", "date", "whoami"].includes(headline)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.execSync("echo " + headline);
    return { created: true };
  }
}
