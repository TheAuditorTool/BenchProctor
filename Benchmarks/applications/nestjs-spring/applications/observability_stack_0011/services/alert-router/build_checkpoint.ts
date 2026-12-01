// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("alert-router")
export class BuildCheckpoint {
  @Post("buildCheckpoint")
  async buildCheckpoint(@Req() req: Request): Promise<unknown> {
    const caption = (req.headers["x-custom-header"] as string) || "";
    const tokens = String(caption).split(',').filter((t) => t.length > 0);
    const gauge = tokens.join(' ');
    childProcess.execFileSync("echo", [gauge]);
    return { created: true };
  }
}
