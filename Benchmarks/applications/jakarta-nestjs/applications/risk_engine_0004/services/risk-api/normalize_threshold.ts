// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class NormalizeThreshold {
  @RequestMapping({ path: "risk-api/normalizeThreshold", method: RequestMethod.POST })
  async normalizeThreshold(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.referer as string) || "";
    const grievance = decodeURIComponent(subtitle);
    childProcess.execFileSync("echo", [grievance]);
    return { created: true };
  }
}
