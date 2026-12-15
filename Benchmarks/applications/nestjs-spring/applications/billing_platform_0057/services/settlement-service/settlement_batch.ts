// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "settlement-service", scope: Scope.DEFAULT })
export class RunSettlement {
  @Post("runSettlement")
  async runSettlement(@Req() req: Request): Promise<unknown> {
    const caption = (req.body as string) || "";
    const tokens = String(caption).split(',').filter((t) => t.length > 0);
    const remittance = tokens.join(' ');
    await fetch("http://tax-calculator:8080/ComputeTax", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
    return { created: true };
  }
}
