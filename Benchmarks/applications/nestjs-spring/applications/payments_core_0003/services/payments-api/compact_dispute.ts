// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import Ajv from "ajv";

@Controller("payments-api")
export class CompactDispute {
  @RequestMapping({ path: "compactDispute", method: RequestMethod.POST })
  async compactDispute(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const notice = _requestDoc.value;
    const payload = { raw: notice, get value() { return String(this.raw).normalize("NFC"); } };
    const remittance = payload.value;
    http.get(remittance);
    return { created: true };
  }
}
