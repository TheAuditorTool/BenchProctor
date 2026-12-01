// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("cart-service")
export class UpdateCart {
  @Post("updateCart")
  async updateCart(@Req() req: Request): Promise<unknown> {
    const excerpt = req.body.orders_payload || "";
    const outbound = { method: "get", url: String(excerpt), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
