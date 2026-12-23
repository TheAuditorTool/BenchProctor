// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class EnrichLedger {
  @RequestMapping({ path: "taxonomy-service/enrichLedger", method: RequestMethod.POST })
  async enrichLedger(@Req() req: Request): Promise<unknown> {
    const note = (req.headers.referer as string) || "";
    childProcess.spawn("echo " + note, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
