// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("dashboard-api")
export class NormalizeMetric {
  @Post("normalizeMetric")
  async normalizeMetric(@Req() req: Request): Promise<unknown> {
    const memo = (req.headers.authorization as string) || "";
    const cohort = `${memo}`;
    childProcess.execSync("echo " + cohort);
    return { created: true };
  }
}
