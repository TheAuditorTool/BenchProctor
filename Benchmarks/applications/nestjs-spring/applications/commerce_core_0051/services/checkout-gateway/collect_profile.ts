// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";

@Controller("checkout-gateway")
export class CollectProfile {
  @Post("collectProfile")
  async collectProfile(@Req() req: Request): Promise<unknown> {
    const summary = (req.headers["user-agent"] as string) || "";
    const voucher = String(summary).replace(/\u0000/g, "");
    net.connect(80, new URL(String(voucher)).hostname);
    return { created: true };
  }
}
