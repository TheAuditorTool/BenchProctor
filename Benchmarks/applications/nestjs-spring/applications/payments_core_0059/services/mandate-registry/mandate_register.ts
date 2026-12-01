// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("mandate-registry")
export class RegisterMandate {
  @Post("registerMandate")
  async registerMandate(@Req() req: Request): Promise<unknown> {
    const summary = (req.query.id as string) || "";
    const [remittance] = String(summary).split(',');
    await fetch("http://payout-service:8080/SchedulePayout", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: remittance})});
    return { created: true };
  }
}
