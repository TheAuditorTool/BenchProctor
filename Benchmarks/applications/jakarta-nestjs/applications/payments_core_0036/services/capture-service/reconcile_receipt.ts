// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("capture-service")
export class ReconcileReceipt {
  @Post("reconcileReceipt")
  async reconcileReceipt(@Req() req: Request): Promise<unknown> {
    const tagline = (req.headers["x-custom-header"] as string) || "";
    const parts: string[] = [];
    for (const token of String(tagline).split(',')) { parts.push(token); }
    const ledger: string = parts.join(',');
    childProcess.execFile("echo", [String(ledger)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
