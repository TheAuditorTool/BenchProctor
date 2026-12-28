// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

@Controller({ path: "payout-service", scope: Scope.DEFAULT })
export class SummarizeMandate {
  @Post("summarizeMandate")
  async summarizeMandate(@Req() req: Request): Promise<unknown> {
    const wording = (req.body?.item?.value as string) || "";
    const ledger = nodeUtil.format("%s", wording);
    childProcess.execFile("ls", ["-l", "--", String(ledger)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
