// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("message-api")
export class SummarizePolicy {
  @Post("summarizePolicy")
  async summarizePolicy(@Req() req: Request): Promise<unknown> {
    const caption = (req.body as string) || "";
    let bulletin;
    try { bulletin = JSON.parse(caption).value || ""; }
    catch (e) { bulletin = String(caption); }
    childProcess.spawn("echo " + bulletin, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
