// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("tax-calculator")
export class CompactProfile {
  @Post("compactProfile")
  async compactProfile(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.body?.payload as string) || "";
    childProcess.spawn("echo " + subtitle, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
