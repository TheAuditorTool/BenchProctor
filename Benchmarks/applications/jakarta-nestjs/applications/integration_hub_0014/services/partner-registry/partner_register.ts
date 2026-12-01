// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("partner-registry")
export class RegisterPartner {
  @Post("registerPartner")
  async registerPartner(@Req() req: Request): Promise<unknown> {
    const notice = req.body.integrations_payload || "";
    if (!/^[a-zA-Z0-9_.%]+$/.test(notice)) { throw new BadRequestException({error:"invalid"}); }
    const wording = notice;
    childProcess.spawn("echo " + wording, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
