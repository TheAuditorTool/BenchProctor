// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("payment-gateway")
export class NormalizeReceipt {
  @Post("normalizeReceipt")
  async normalizeReceipt(@Req() req: Request): Promise<unknown> {
    const citation = (req.cookies?.session_token as string) || "";
    const dunning = `${citation}`;
    childProcess.spawnSync("sh", { input: "ls -l " + dunning, encoding: "utf8" });
    return { created: true };
  }
}
