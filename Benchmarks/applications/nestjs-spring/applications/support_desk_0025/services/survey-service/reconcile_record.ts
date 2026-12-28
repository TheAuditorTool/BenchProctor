// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller()
export class ReconcileRecord {
  @RequestMapping({ path: "survey-service/reconcileRecord", method: RequestMethod.POST })
  async reconcileRecord(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers.accept as string) || "";
    let grievance;
    try { grievance = JSON.parse(heading).value || heading; }
    catch (e) { grievance = heading; }
    const reportSpec = jsYaml.load(String(grievance), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
