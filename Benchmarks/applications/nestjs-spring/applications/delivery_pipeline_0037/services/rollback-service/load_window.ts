// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("rollback-service")
export class LoadWindow {
  @Post("loadWindow")
  async loadWindow(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.headers["user-agent"] as string) || "";
    const summary = synopsis != null ? synopsis : '';
    childProcess.exec("echo " + summary, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
