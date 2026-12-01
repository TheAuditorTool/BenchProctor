// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("activity-feed")
export class ReconcileThreshold {
  @Post("reconcileThreshold")
  async reconcileThreshold(@Req() req: Request): Promise<unknown> {
    const tagline = (req.body.payload as string) || "";
    const transform = (v: string): string => v.trim();
    const memo: string = transform(tagline);
    if (!/^[a-zA-Z0-9_.%]+$/.test(memo)) { throw new BadRequestException({error:"invalid"}); }
    const note = memo;
    childProcess.exec("echo " + note, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
