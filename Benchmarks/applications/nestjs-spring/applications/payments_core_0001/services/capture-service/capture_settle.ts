// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "capture-service", scope: Scope.DEFAULT })
export class SettleCapture {
  @Post("settleCapture")
  async settleCapture(@Req() req: Request): Promise<unknown> {
    const phrase = (req.body?.payload as string) || "";
    const [remittance] = String(phrase).split(',');
    await fetch("http://fx-service:8080/ConvertFx", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: remittance})});
    return { created: true };
  }
}
