// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("rate-shopper")
export class ShopRate {
  @Post("shopRate")
  async shopRate(@Req() req: Request): Promise<unknown> {
    const preface = (req.query.id as string) || "";
    await fetch("http://carrier-gateway:8080/DispatchCarrier", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: preface})});
    return { created: true };
  }
}
