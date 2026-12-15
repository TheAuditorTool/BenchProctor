// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller()
export class SummarizeLedger {
  @RequestMapping({ path: "ledger-sync/summarizeLedger", method: RequestMethod.POST })
  async summarizeLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const footnote = _requestDoc.value;
    let remittance;
    try { remittance = JSON.parse(footnote).value || ""; }
    catch (e) { remittance = String(footnote); }
    const arrears = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
    await axios.post(String(arrears), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
