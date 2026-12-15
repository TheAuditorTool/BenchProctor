// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { createClient } from "redis";
import axios from "axios";

@Controller()
export class AnnotateMandate {
  @RequestMapping({ path: "reconcile-service/annotateMandate", method: RequestMethod.POST })
  async annotateMandate(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const headline = (await _cache.get("user_data")) || "";
    let ledger;
    try { ledger = JSON.parse(headline).value || headline; }
    catch (e) { ledger = headline; }
    const remittance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(ledger));
    const outbound = { method: "get", url: String(remittance), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
