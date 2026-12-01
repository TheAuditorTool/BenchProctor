// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("dashboard-api")
export class BuildDigest {
  @Post("buildDigest")
  async buildDigest(@Req() req: Request): Promise<unknown> {
    const memo = (req.body?.field as string) || "";
    const cohort = memo != null ? memo : '';
    if (!/^(asc|desc|name|created)$/.test(String(cohort))) { throw new BadRequestException({error:"invalid"}); }
    const gauge = cohort;
    childProcess.exec("echo " + gauge, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
