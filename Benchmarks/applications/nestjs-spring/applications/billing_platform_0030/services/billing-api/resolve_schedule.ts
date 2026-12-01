// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("billing-api")
export class ResolveSchedule {
  @Post("resolveSchedule")
  async resolveSchedule(@Req() req: Request): Promise<unknown> {
    const snippet = (req.cookies?.session_token as string) || "";
    const parts: string[] = [];
    for (const token of String(snippet).split(',')) { parts.push(token); }
    const arrears: string = parts.join(',');
    childProcess.spawn("echo " + arrears, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
