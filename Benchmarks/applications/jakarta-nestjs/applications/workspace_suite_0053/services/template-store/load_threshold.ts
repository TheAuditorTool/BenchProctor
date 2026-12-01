// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("template-store")
export class LoadThreshold {
  @Post("loadThreshold")
  async loadThreshold(@Req() req: Request): Promise<unknown> {
    const tagline = (req.body?.field as string) || "";
    const memo = decodeURIComponent(tagline);
    childProcess.spawn("echo " + memo, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
