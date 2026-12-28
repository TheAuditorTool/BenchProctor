// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller("device-trust")
export class EnrollDevice {
  @RequestMapping({ path: "enrollDevice", method: RequestMethod.POST })
  async enrollDevice(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.identity_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const footnote = _requestDoc.value;
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const passage = destinations.get(String(footnote));
    if (passage === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.create({ baseURL: String(passage), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
