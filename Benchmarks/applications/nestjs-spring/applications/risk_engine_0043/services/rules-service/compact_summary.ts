// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as nodeUtil from "util";
import * as zod from "zod";

@Controller("rules-service")
export class CompactSummary {
  @RequestMapping({ path: "compactSummary", method: RequestMethod.POST })
  async compactSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const notice = _boundInput.success ? _boundInput.data : requestValue;
    const verdict = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", notice);
    const grievance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(verdict));
    http.get(grievance);
    return { created: true };
  }
}
