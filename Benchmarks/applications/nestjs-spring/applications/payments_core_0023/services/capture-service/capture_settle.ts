// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class SettleCapture {
  @Post()
  async settleCapture(@Req() req: Request): Promise<unknown> {
    const headline = (req.body?.field as string) || "";
    const parts: string[] = [];
    for (const token of String(headline).split(',')) { if (token !== '') { parts.push(token); } }
    const disbursement: string = parts.join(',');
    await fetch("http://mandate-registry:8080/RegisterMandate", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: disbursement})});
    return { created: true };
  }
}
