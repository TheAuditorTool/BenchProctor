// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("partner-registry")
export class RegisterPartner {
  @Post("registerPartner")
  async registerPartner(@Req() req: Request): Promise<unknown> {
    const passage = req.body.integrations_payload || "";
    childProcess.exec("echo " + passage, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
