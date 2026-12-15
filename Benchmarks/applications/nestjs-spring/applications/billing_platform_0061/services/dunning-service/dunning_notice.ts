// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class SendDunningNotice {
  @Post()
  async sendDunningNotice(@Req() req: Request): Promise<unknown> {
    const footnote = (req.headers["x-forwarded-for"] as string) || "";
    const [remittance] = String(footnote).split(',');
    await fetch("http://ledger-sync:8080/PostLedgerEntry", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
    return { created: true };
  }
}
