// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("quota-service")
export class ArchiveThreshold {
  @Post("archiveThreshold")
  async archiveThreshold(@Req() req: Request): Promise<unknown> {
    const note = (req.headers.referer as string) || "";
    const [handshake] = String(note).split(',');
    childProcess.execFileSync("echo", [handshake]);
    return { created: true };
  }
}
