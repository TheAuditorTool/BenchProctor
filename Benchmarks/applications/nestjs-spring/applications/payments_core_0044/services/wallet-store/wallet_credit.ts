// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("wallet-store")
export class CreditWallet {
  @Post("creditWallet")
  async creditWallet(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers["x-custom-header"] as string) || "";
    const chunks: string[] = [];
    chunks.push(String(heading));
    const ledger = chunks.join("");
    await fetch("http://reconcile-service:8080/RunReconciliation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
    return { created: true };
  }
}
