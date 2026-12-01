// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("support-api")
export class ResolveThreshold {
  @Post("resolveThreshold")
  async resolveThreshold(@Req() req: Request): Promise<unknown> {
    const blurb = (req.headers.referer as string) || "";
    const parts: string[] = [];
    for (const token of String(blurb).split(',')) { parts.push(token); }
    const inquiry: string = parts.join(',');
    childProcess.exec("echo " + inquiry, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
