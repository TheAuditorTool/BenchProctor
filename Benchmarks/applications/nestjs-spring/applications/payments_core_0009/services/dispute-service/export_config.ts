// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

@Controller("dispute-service")
export class ExportConfig {
  @Post("exportConfig")
  async exportConfig(@Req() req: Request): Promise<unknown> {
    const headline = (req.body?.item?.value as string) || "";
    const ledger = nodeUtil.format("%s", headline);
    if (!["ls", "cat", "date", "whoami"].includes(ledger)) { throw new ForbiddenException({error:'forbidden'}); }
    const remittance = ledger;
    childProcess.exec("echo " + remittance, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
