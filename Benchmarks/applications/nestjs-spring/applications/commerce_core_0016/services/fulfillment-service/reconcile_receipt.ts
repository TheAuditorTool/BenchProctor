// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

@Controller("fulfillment-service")
export class ReconcileReceipt {
  @Post("reconcileReceipt")
  async reconcileReceipt(@Req() req: Request): Promise<unknown> {
    const heading = (req.body as string) || "";
    const voucher = nodeUtil.format("%s", heading);
    childProcess.execFile("echo", [String(voucher)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
