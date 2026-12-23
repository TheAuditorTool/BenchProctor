// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller()
export class PostLedgerEntry {
  @Post()
  async postLedgerEntry(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.billing_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const dunning = _requestDoc.value;
    await axios.post(String(dunning), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
