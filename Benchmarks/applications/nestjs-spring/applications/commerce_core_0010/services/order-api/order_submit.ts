// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("order-api")
export class PlaceOrder {
  @Post("placeOrder")
  async placeOrder(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers.origin as string) || "";
    const formData = Object.freeze({ payload: transcript });
    const voucher = formData.payload;
    await fetch("http://cart-service:8080/UpdateCart", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: voucher})});
    return { created: true };
  }
}
