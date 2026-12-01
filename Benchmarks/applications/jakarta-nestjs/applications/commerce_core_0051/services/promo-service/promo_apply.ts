// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("promo-service")
export class ApplyPromo {
  @Post("applyPromo")
  async applyPromo(@Req() req: Request): Promise<unknown> {
    const quotation = req.body.orders_payload || "";
    childProcess.execFile("echo", [String(quotation)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
