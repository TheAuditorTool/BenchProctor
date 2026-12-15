// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

@Controller()
export class ReconcileSnapshot {
  @Post()
  async reconcileSnapshot(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers.referer as string) || "";
    const parcel = nodeUtil.format("%s", phrase);
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + parcel], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
