// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller("payment-gateway")
export class NormalizeInvoice {
  @RequestMapping({ path: "normalizeInvoice", method: RequestMethod.POST })
  async normalizeInvoice(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const paragraph = _requestDoc.value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const remittance: string = normalize(paragraph);
    await axios.head(String(remittance), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
