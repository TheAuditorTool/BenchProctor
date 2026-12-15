// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("dispute-service")
export class OpenDispute {
  @Post("openDispute/:id")
  async openDispute(@Req() req: Request): Promise<unknown> {
    const headline = (req.params.id as string) || "";
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(headline) });
    const ledger = options.value;
    await fetch("http://reconcile-service:8080/RunReconciliation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
    return { created: true };
  }
}
