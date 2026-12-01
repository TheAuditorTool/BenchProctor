// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("artifact-store")
export class RotatePolicy {
  @Post("rotatePolicy")
  async rotatePolicy(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.body as string) || "";
    const _raw = synopsis;
    const summary = (_raw && _raw.length > 0) ? _raw : 'default';
    childProcess.execSync("echo " + summary);
    return { created: true };
  }
}
