// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("retry-service")
export class ArchiveSchedule {
  @Post("archiveSchedule")
  async archiveSchedule(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.referer as string) || "";
    const handshake = subtitle != null ? subtitle : '';
    childProcess.spawn("echo " + handshake, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
