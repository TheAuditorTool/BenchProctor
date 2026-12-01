// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("macro-service")
export class SummarizeRoster {
  @Post("summarizeRoster")
  async summarizeRoster(@Req() req: Request): Promise<unknown> {
    const transcript = (req.body.payload as string) || "";
    childProcess.exec("echo " + transcript, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
