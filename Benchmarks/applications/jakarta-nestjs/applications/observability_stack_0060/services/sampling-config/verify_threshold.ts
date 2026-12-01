// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("sampling-config")
export class VerifyThreshold {
  @Post("verifyThreshold")
  async verifyThreshold(@Req() req: Request): Promise<unknown> {
    const memo = (req.headers.referer as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const cohort: string = normalize(memo);
    if (!["ls", "cat", "date", "whoami"].includes(cohort)) { throw new ForbiddenException({error:'forbidden'}); }
    const gauge = cohort;
    childProcess.execSync("echo " + gauge);
    return { created: true };
  }
}
