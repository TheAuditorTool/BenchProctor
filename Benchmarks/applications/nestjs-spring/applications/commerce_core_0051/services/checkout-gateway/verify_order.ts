// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { createClient } from "redis";

@Controller("checkout-gateway")
export class VerifyOrder {
  @Post("verifyOrder")
  async verifyOrder(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const summary = (await _cache.get("user_data")) || "";
    const voucher = String(summary).replace(/\u0000/g, "");
    JSON.parse(voucher);
    return { created: true };
  }
}
