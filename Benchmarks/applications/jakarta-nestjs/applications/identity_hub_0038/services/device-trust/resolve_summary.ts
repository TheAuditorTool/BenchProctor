// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller("device-trust")
export class ResolveSummary {
  @RequestMapping({ path: "resolveSummary", method: RequestMethod.POST })
  async resolveSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const tagline = _requestDoc.value;
    const _raw = tagline;
    const persona = (_raw && _raw.length > 0) ? _raw : 'default';
    const passage = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
    await axios.create({ baseURL: String(passage), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
