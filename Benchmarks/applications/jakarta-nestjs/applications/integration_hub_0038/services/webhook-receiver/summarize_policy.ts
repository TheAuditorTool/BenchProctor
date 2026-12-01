// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("webhook-receiver")
export class SummarizePolicy {
  @Post("summarizePolicy")
  async summarizePolicy(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers.authorization as string) || "";
    const handshake = String(passage).replace(/\u0000/g, "");
    childProcess.execFileSync("echo", [handshake]);
    return { created: true };
  }
}
