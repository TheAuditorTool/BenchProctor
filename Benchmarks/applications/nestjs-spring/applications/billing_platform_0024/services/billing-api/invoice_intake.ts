// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";

@Controller()
export class SubmitInvoice {
  @Post()
  async submitInvoice(@Req() req: Request): Promise<unknown> {
    const quotation = (req.query.id as string) || "";
    const remittance = nodeUtil.format("%s", quotation);
    await fetch("http://ledger-sync:8080/PostLedgerEntry", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
    return { created: true };
  }
}
