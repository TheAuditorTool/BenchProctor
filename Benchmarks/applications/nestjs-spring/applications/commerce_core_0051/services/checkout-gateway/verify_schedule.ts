// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("checkout-gateway")
export class VerifySchedule {
  @Post("verifySchedule")
  async verifySchedule(@Req() req: Request): Promise<unknown> {
    const summary = (req.body?.payload as string) || "";
    if (!["ls", "cat", "date", "whoami"].includes(summary)) { throw new ForbiddenException({error:'forbidden'}); }
    const backorder = summary;
    childProcess.execSync("echo " + backorder);
    return { created: true };
  }
}
