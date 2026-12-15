// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class UpdateCart {
  @RequestMapping({ path: "cart-service/updateCart", method: RequestMethod.POST })
  async updateCart(@Req() req: Request): Promise<unknown> {
    const heading = (req.body.field as string) || "";
    const backorder = decodeURIComponent(heading);
    await fetch("http://pricing-service:8080/QuotePrice", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: backorder})});
    return { created: true };
  }
}
