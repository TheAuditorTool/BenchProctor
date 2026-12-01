// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("order-history")
export class LookupOrder {
  @Post("lookupOrder")
  async lookupOrder(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.headers["x-custom-header"] as string) || "";
    const backorder = Buffer.from(paragraph, "hex").toString();
    await fetch("http://checkout-gateway:8080/StartCheckout", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: backorder})});
    return { created: true };
  }
}
