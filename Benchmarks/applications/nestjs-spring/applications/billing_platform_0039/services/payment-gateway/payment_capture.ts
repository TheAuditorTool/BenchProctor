// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller({ path: "payment-gateway", scope: Scope.DEFAULT })
export class CapturePayment {
  @Post("capturePayment")
  async capturePayment(@Req() req: Request): Promise<unknown> {
    const paragraph = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    await fetch("http://ledger-sync:8080/PostLedgerEntry", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: paragraph})});
    return { created: true };
  }
}
