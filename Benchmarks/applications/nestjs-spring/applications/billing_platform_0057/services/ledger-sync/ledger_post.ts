// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller("ledger-sync")
export class PostLedgerEntry {
  @Post("postLedgerEntry")
  async postLedgerEntry(@Req() req: Request): Promise<unknown> {
    const caption = (await shared.mq.receive("app-events"));
    const transform = (v: string): string => v.trim();
    const remittance: string = transform(caption);
    await fetch("http://dunning-service:8080/SendDunningNotice", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
    return { created: true };
  }
}
