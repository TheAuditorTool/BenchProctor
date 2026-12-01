// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("platform-api")
export class ProvisionTenant {
  @Post("provisionTenant")
  async provisionTenant(@Req() req: Request): Promise<unknown> {
    const blurb = req.body.platform_payload || "";
    childProcess.exec("echo " + blurb, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
