// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("rate-shopper")
export class ShopRate {
  @Post("shopRate")
  async shopRate(@Req() req: Request): Promise<unknown> {
    const notice = req.body.shipping_payload || "";
    const outbound = { method: "get", url: String(notice), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
