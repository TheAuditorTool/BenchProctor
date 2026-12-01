// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("dunning-service")
export class SendDunningNotice {
  @Post("sendDunningNotice")
  async sendDunningNotice(@Req() req: Request): Promise<unknown> {
    const dunning = req.body.billing_payload || "";
    if (!/^[a-zA-Z0-9_.%]+$/.test(dunning)) { throw new BadRequestException({error:"invalid"}); }
    const arrears = dunning;
    childProcess.spawn("echo " + arrears, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
