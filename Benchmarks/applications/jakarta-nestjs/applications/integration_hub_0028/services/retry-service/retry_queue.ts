// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("retry-service")
export class QueueRetry {
  @Post("queueRetry")
  async queueRetry(@Req() req: Request): Promise<unknown> {
    const transcript = req.body.integrations_payload || "";
    childProcess.spawn("echo " + transcript, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
