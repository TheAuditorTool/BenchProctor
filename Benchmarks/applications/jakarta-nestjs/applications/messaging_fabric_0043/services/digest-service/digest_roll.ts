// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("digest-service")
export class RollDigest {
  @Post("rollDigest")
  async rollDigest(@Req() req: Request): Promise<unknown> {
    const snippet = req.body.messaging_payload || "";
    childProcess.execSync("echo " + snippet);
    return { created: true };
  }
}
