// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("order-history")
export class VerifyBundle {
  @Post("verifyBundle")
  async verifyBundle(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.body as string) || "";
    const [backorder] = String(paragraph).split(',');
    childProcess.execSync("echo " + backorder);
    return { created: true };
  }
}
