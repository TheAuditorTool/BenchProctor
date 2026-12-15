// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("rules-service")
export class NormalizeCheckpoint {
  @RequestMapping({ path: "normalizeCheckpoint", method: RequestMethod.POST })
  async normalizeCheckpoint(@Req() req: Request): Promise<unknown> {
    const notice = (req.headers.referer as string) || "";
    const _raw = notice;
    const verdict = (_raw && _raw.length > 0) ? _raw : 'default';
    childProcess.execSync("echo " + verdict);
    return { created: true };
  }
}
