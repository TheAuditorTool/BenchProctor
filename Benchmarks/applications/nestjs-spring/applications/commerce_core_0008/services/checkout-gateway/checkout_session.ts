// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "checkout-gateway", scope: Scope.DEFAULT })
export class StartCheckout {
  @Post("startCheckout")
  async startCheckout(@Req() req: Request): Promise<unknown> {
    const snippet = (req.headers.accept as string) || "";
    const _raw = snippet;
    const voucher = (_raw && _raw.length > 0) ? _raw : 'default';
    await fetch("http://returns-service:8080/RequestReturn", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: voucher})});
    return { created: true };
  }
}
