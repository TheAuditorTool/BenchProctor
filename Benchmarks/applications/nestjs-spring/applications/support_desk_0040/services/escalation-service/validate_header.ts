// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import Ajv from "ajv";

@Controller()
export class ValidateHeader {
  @RequestMapping({ path: "escalation-service/validateHeader", method: RequestMethod.POST })
  async validateHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const wording = _requestDoc.value;
    const fields = new Map([["value", String(wording)]]);
    const grievance = fields.get("value") ?? "";
    const inquiry = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(grievance));
    http.get(inquiry);
    return { created: true };
  }
}
