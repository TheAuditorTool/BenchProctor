// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class ComputeTax {
  @RequestMapping({ path: "tax-calculator/computeTax/:id", method: RequestMethod.POST })
  async computeTax(@Req() req: Request): Promise<unknown> {
    const subject = (req.params.id as string) || "";
    const received = { value: String(subject), receivedAt: Date.now() };
    const { value: arrears } = received;
    await fetch("http://dunning-service:8080/SendDunningNotice", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: arrears})});
    return { created: true };
  }
}
