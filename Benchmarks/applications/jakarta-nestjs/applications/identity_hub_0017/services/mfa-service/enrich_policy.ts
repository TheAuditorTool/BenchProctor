// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller()
export class EnrichPolicy {
  @RequestMapping({ path: "mfa-service/enrichPolicy", method: RequestMethod.POST })
  async enrichPolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const notice = _requestDoc.value;
    const fields = new Map([["value", String(notice)]]);
    const persona = fields.get("value") ?? "";
    const subject = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
    await axios.post(String(subject), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
