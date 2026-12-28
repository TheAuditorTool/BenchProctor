// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller()
export class RenderProfile {
  @RequestMapping({ path: "bounce-handler/renderProfile", method: RequestMethod.POST })
  async renderProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const headline = _requestDoc.value;
    let bulletin;
    try { bulletin = JSON.parse(headline).value || headline; }
    catch (e) { bulletin = headline; }
    const excerpt = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(bulletin));
    const outbound = { method: "get", url: String(excerpt), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
