// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("payout-service")
export class MergeDispute {
  @Post("mergeDispute")
  async mergeDispute(@Req() req: Request): Promise<unknown> {
    const summary = (req.headers["user-agent"] as string) || "";
    const remittance = summary != null ? summary : '';
    if (!["ls", "cat", "date", "whoami"].includes(remittance)) { throw new ForbiddenException({error:'forbidden'}); }
    const ledger = remittance;
    childProcess.spawn("echo " + ledger, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
