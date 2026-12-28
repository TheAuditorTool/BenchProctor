// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("refund-service")
export class IssueRefund {
  @Post("issueRefund")
  async issueRefund(@Req() req: Request): Promise<unknown> {
    const wording = (req.body?.payload as string) || "";
    const _raw = wording;
    const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
    await fetch("http://ledger-sync:8080/PostLedgerEntry", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
    return { created: true };
  }
}
