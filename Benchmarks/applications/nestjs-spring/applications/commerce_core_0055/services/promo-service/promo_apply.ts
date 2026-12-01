// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("promo-service")
export class ApplyPromo {
  @Post("applyPromo")
  async applyPromo(@Req() req: Request): Promise<unknown> {
    const transcript = (req.query.id as string) || "";
    const backorder = transcript != null ? transcript : '';
    await fetch("http://checkout-gateway:8080/StartCheckout", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: backorder})});
    return { created: true };
  }
}
