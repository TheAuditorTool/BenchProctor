// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("model-scorer")
export class SummarizeReport {
  @Post("summarizeReport")
  async summarizeReport(@Req() req: Request): Promise<unknown> {
    const headline = (req.body as string) || "";
    const verdict = Buffer.from(headline, "utf-8").toString();
    childProcess.execFileSync("echo", [verdict]);
    return { created: true };
  }
}
