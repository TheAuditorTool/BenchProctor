// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class NormalizeRoster {
  @Post()
  async normalizeRoster(@Req() req: Request): Promise<unknown> {
    const remark = (req.cookies?.session_token as string) || "";
    const dunning = Buffer.from(remark, "hex").toString();
    if (!/^[a-zA-Z0-9_.%]+$/.test(dunning)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawn("echo " + dunning, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
