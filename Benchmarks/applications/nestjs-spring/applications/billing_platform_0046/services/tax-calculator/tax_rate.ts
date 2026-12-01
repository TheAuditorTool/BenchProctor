// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("tax-calculator")
export class ComputeTax {
  @Post("computeTax")
  async computeTax(@Req() req: Request): Promise<unknown> {
    const remark = (req.body?.multipart_field as string) || "";
    const remittance = remark != null ? remark : '';
    await fetch("http://dunning-service:8080/SendDunningNotice", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
    return { created: true };
  }
}
