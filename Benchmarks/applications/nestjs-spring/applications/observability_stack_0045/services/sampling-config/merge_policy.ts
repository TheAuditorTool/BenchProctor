// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";

@Controller()
export class MergePolicy {
  @RequestMapping({ path: "sampling-config/mergePolicy", method: RequestMethod.POST })
  async mergePolicy(@Req() req: Request): Promise<unknown> {
    const heading = (req.cookies?.session_token as string) || "";
    const cohort = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", heading);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const gauge = destinations.get(String(cohort));
    if (gauge === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await fetch(String(gauge), { redirect: "manual" });
    return { created: true };
  }
}
