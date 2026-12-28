// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("rules-service")
export class ValidateRecord {
  @RequestMapping({ path: "validateRecord", method: RequestMethod.POST })
  async validateRecord(@Req() req: Request): Promise<unknown> {
    const summary = process.env.RISK_INPUT_0014 || "";
    const transform = (v: string): string => v.trim();
    const grievance: string = transform(summary);
    childProcess.spawn("echo " + grievance, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
