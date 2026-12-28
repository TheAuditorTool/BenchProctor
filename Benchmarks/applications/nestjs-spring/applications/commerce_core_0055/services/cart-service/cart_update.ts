// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "cart-service", scope: Scope.DEFAULT })
export class UpdateCart {
  @Post("updateCart")
  async updateCart(@Req() req: Request): Promise<unknown> {
    const transcript = (req.query.id as string) || "";
    const transform = (v: string): string => v.trim();
    const backorder: string = transform(transcript);
    await fetch("http://order-api:8080/PlaceOrder", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: backorder})});
    return { created: true };
  }
}
