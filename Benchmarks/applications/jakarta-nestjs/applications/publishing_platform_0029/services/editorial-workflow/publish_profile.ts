// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("editorial-workflow")
export class PublishProfile {
  @RequestMapping({ path: "publishProfile", method: RequestMethod.POST })
  async publishProfile(@Req() req: Request): Promise<unknown> {
    const tagline = (req.cookies?.session_token as string) || "";
    const byline = Buffer.from(tagline, "base64").toString();
    if (!["ls", "cat", "date", "whoami"].includes(byline)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.execSync("echo " + byline);
    return { created: true };
  }
}
