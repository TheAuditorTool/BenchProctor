// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("dispute-service")
export class OpenDispute {
  @RequestMapping({ path: "openDispute", method: RequestMethod.POST })
  async openDispute(@Req() req: Request): Promise<unknown> {
    const wording = (req.headers.accept as string) || "";
    const parts: string[] = [];
    for (const token of String(wording).split(',')) { if (token !== '') { parts.push(token); } }
    const ledger: string = parts.join(',');
    await fetch("http://payout-service:8080/SchedulePayout", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
    return { created: true };
  }
}
