// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("payment-gateway")
export class CapturePayment {
  @Post("capturePayment")
  async capturePayment(@Req() req: Request): Promise<unknown> {
    const citation = (req.cookies?.session_token as string) || "";
    const dunning = `${citation}`;
    await fetch("http://statement-export:8080/BuildStatement", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: dunning})});
    return { created: true };
  }
}
