// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class ReconcileConfig {
  @RequestMapping({ path: "token-service/reconcileConfig", method: RequestMethod.POST })
  async reconcileConfig(@Req() req: Request): Promise<unknown> {
    const tagline = (req.cookies?.session_token as string) || "";
    const persona = String(tagline).replace(/\u0000/g, "");
    childProcess.exec("echo " + persona, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
