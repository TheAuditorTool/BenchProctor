// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller({ path: "wallet-store", scope: Scope.DEFAULT })
export class CreditWallet {
  @Post("creditWallet")
  async creditWallet(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.payments_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const ledger = _requestDoc.value;
    await axios.post(String(ledger), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
