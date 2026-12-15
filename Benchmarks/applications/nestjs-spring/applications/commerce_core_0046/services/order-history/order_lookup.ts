// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("order-history")
export class LookupOrder {
  @RequestMapping({ path: "lookupOrder", method: RequestMethod.POST })
  async lookupOrder(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers["user-agent"] as string) || "";
    const chunks: string[] = [];
    chunks.push(String(transcript));
    const voucher = chunks.join("");
    await fetch("http://checkout-gateway:8080/StartCheckout", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: voucher})});
    return { created: true };
  }
}
