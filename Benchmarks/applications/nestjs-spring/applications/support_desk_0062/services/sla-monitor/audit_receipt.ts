// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("sla-monitor")
export class AuditReceipt {
  @Post("auditReceipt")
  async auditReceipt(@Req() req: Request): Promise<unknown> {
    const blurb = (req.body as string) || "";
    childProcess.exec("echo " + blurb, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
