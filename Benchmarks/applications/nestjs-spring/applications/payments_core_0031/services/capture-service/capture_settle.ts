// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "capture-service", scope: Scope.DEFAULT })
export class SettleCapture {
  @Post("settleCapture")
  async settleCapture(@Req() req: Request): Promise<unknown> {
    const notice = (req.body as string) || "";
    const _raw = notice;
    const disbursement = (_raw && _raw.length > 0) ? _raw : 'default';
    await fetch("http://wallet-store:8080/CreditWallet", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: disbursement})});
    return { created: true };
  }
}
