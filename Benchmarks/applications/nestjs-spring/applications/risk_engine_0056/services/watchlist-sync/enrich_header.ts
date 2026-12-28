// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller("watchlist-sync")
export class EnrichHeader {
  @RequestMapping({ path: "enrichHeader", method: RequestMethod.POST })
  async enrichHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const tagline = _requestDoc.value;
    let grievance;
    try { grievance = JSON.parse(tagline).value || ""; }
    catch (e) { grievance = String(tagline); }
    const verdict = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(grievance));
    const outbound = { method: "get", url: String(verdict), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
