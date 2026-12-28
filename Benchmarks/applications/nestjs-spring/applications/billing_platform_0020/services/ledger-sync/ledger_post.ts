// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("ledger-sync")
export class PostLedgerEntry {
  @RequestMapping({ path: "postLedgerEntry", method: RequestMethod.POST })
  async postLedgerEntry(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers["x-custom-header"] as string) || "";
    const [remittance] = String(phrase).split(',');
    await fetch("http://billing-api:8080/SubmitInvoice", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
    return { created: true };
  }
}
