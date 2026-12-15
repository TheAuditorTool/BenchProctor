// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import Ajv from "ajv";

@Controller()
export class EnrichSurvey {
  @RequestMapping({ path: "escalation-service/enrichSurvey", method: RequestMethod.POST })
  async enrichSurvey(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const note = _requestDoc.value;
    let grievance;
    try { grievance = JSON.parse(note).value || note; }
    catch (e) { grievance = note; }
    const reportSpec = jsYaml.load(String(grievance), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
