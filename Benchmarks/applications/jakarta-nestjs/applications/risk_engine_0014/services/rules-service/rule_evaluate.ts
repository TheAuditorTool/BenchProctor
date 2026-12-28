// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import Ajv from "ajv";

@Controller("rules-service")
export class EvaluateRule {
  @RequestMapping({ path: "evaluateRule", method: RequestMethod.POST })
  async evaluateRule(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.risk_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const notice = _requestDoc.value;
    http.get(notice);
    return { created: true };
  }
}
