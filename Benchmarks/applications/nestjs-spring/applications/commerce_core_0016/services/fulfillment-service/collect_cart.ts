// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("fulfillment-service")
export class CollectCart {
  @Post("collectCart")
  async collectCart(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers.referer as string) || "";
    const parts: string[] = [];
    for (const token of String(heading).split(',')) { parts.push(token); }
    const voucher: string = parts.join(',');
    childProcess.execSync("echo " + voucher);
    return { created: true };
  }
}
