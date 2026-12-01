// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("order-history")
export class MergeCart {
  @Post("mergeCart")
  async mergeCart(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.body as string) || "";
    const backorder = String(paragraph).split(/[ \t]+/).join(" ");
    childProcess.execFile("echo", [String(backorder)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
