// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as zod from "zod";

@Controller("trace-collector")
export class AuditThreshold {
  @RequestMapping({ path: "auditThreshold", method: RequestMethod.POST })
  async auditThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const heading = _boundInput.success ? _boundInput.data : requestValue;
    let cohort;
    try { cohort = JSON.parse(heading).value || heading; }
    catch (e) { cohort = heading; }
    const reportSpec = jsYaml.load(String(cohort), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
