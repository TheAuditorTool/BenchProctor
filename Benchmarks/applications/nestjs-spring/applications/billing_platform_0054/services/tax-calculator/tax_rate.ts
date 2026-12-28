// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";

@Controller()
export class ComputeTax {
  @Post()
  async computeTax(@Req() req: Request): Promise<unknown> {
    const remark = (req.body.payload as string) || "";
    const dunning = nodeUtil.format("%s", remark);
    await fetch("http://payment-gateway:8080/CapturePayment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: dunning})});
    return { created: true };
  }
}
