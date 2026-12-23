// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

@Controller()
export class ResolveMapping {
  @Post()
  async resolveMapping(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.body?.item?.value as string) || "";
    const handshake = nodeUtil.format("%s", synopsis);
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + handshake], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
