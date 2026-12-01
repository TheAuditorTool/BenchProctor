// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("sla-monitor")
export class MergeBundle {
  @Post("mergeBundle")
  async mergeBundle(@Req() req: Request): Promise<unknown> {
    const blurb = (req.body as string) || "";
    const transform = (v: string): string => v.trim();
    const inquiry: string = transform(blurb);
    if (!/^[a-zA-Z0-9_.%]+$/.test(inquiry)) { throw new BadRequestException({error:"invalid"}); }
    const grievance = inquiry;
    childProcess.spawn("echo " + grievance, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
