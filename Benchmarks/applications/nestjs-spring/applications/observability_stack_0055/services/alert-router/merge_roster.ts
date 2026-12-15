// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller("alert-router")
export class MergeRoster {
  @RequestMapping({ path: "mergeRoster", method: RequestMethod.POST })
  async mergeRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const notice = _boundInput.success ? _boundInput.data : requestValue;
    const _mod = await import("./shared.mjs");
    const gauge: string = _mod.passthrough(notice);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const cohort = destinations.get(String(gauge));
    if (cohort === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(cohort), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
