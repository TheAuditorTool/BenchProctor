// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("tax-calculator")
export class ComputeTax {
  @Post("computeTax")
  async computeTax(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers["x-forwarded-for"] as string) || "";
    const tokens = String(subtitle).split(',').filter((t) => t.length > 0);
    const remittance = tokens.join(' ');
    await fetch("http://settlement-service:8080/RunSettlement", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
    return { created: true };
  }
}
