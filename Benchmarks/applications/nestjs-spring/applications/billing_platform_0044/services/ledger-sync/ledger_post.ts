// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class PostLedgerEntry {
  @Post()
  async postLedgerEntry(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.headers["x-forwarded-host"] as string) || "";
    const [remittance] = String(paragraph).split(',');
    await fetch("http://payment-gateway:8080/CapturePayment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
    return { created: true };
  }
}
