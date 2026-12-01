// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("dunning-service")
export class VerifyLedger {
  @Post("verifyLedger")
  async verifyLedger(@Req() req: Request): Promise<unknown> {
    const snippet = (req.body.field as string) || "";
    const arrears = String(snippet).replace(/\u0000/g, "");
    if (!["ls", "cat", "date", "whoami"].includes(arrears)) { throw new ForbiddenException({error:'forbidden'}); }
    const remittance = arrears;
    childProcess.spawn("echo " + remittance, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
