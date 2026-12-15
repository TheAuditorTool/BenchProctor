// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class CheckSla {
  @RequestMapping({ path: "sla-monitor/checkSla", method: RequestMethod.POST })
  async checkSla(@Req() req: Request): Promise<unknown> {
    const footnote = req.body.support_payload || "";
    childProcess.exec("echo " + footnote, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
