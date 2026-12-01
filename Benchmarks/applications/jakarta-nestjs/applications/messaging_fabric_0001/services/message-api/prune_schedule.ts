// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("message-api")
export class PruneSchedule {
  @Post("pruneSchedule")
  async pruneSchedule(@Req() req: Request): Promise<unknown> {
    const footnote = (req.headers["x-custom-header"] as string) || "";
    const bulletin = String(footnote).replace(/\u0000/g, "");
    childProcess.spawn("echo " + bulletin, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
