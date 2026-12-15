// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("screening-service")
export class ResolveManifest {
  @Post("resolveManifest")
  async resolveManifest(@Req() req: Request): Promise<unknown> {
    const notice = (req.headers.referer as string) || "";
    const parts: string[] = [];
    for (const token of String(notice).split(',')) { if (token !== '') { parts.push(token); } }
    const verdict: string = parts.join(',');
    childProcess.execSync("echo " + verdict);
    return { created: true };
  }
}
