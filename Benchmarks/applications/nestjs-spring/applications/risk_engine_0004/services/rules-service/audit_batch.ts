// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller()
export class AuditBatch {
  @RequestMapping({ path: "rules-service/auditBatch", method: RequestMethod.POST })
  async auditBatch(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.accept as string) || "";
    const parts: string[] = [];
    for (const token of String(subtitle).split(',')) { if (token !== '') { parts.push(token); } }
    const grievance: string = parts.join(',');
    const reportSpec = jsYaml.load(String(grievance), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
