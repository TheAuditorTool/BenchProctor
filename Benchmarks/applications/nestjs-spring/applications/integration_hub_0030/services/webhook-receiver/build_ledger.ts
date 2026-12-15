// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

@Controller({ path: "webhook-receiver", scope: Scope.DEFAULT })
export class BuildLedger {
  @Post("buildLedger")
  async buildLedger(@Req() req: Request): Promise<unknown> {
    const phrase = process.env.INTEGRATIONS_INPUT_0030 || "";
    const handshake = nodeUtil.format("%s", phrase);
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + handshake], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
