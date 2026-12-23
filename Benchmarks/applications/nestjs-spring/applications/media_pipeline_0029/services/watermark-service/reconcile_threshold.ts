// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("watermark-service")
export class ReconcileThreshold {
  @Post("reconcileThreshold")
  async reconcileThreshold(@Req() req: Request): Promise<unknown> {
    const phrase = (req.body?.item?.value as string) || "";
    const _raw = phrase;
    const montage = (_raw && _raw.length > 0) ? _raw : 'default';
    childProcess.execFileSync("echo", [montage]);
    return { created: true };
  }
}
