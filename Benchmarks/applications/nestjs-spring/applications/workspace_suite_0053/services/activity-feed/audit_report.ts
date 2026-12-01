// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("activity-feed")
export class AuditReport {
  @Post("auditReport")
  async auditReport(@Req() req: Request): Promise<unknown> {
    const tagline = (req.headers["x-custom-header"] as string) || "";
    const [memo] = String(tagline).split(',');
    childProcess.spawn("echo " + memo, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
