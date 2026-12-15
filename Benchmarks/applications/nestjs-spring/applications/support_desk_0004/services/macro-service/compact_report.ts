// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller("macro-service")
export class CompactReport {
  @RequestMapping({ path: "compactReport", method: RequestMethod.POST })
  async compactReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    const [grievance] = String(passage).split(',');
    const inquiry = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(grievance));
    await axios.post(String(inquiry), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
