// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller("dashboard-api")
export class ResolveDigest {
  @Post("resolveDigest")
  async resolveDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const heading = _boundInput.success ? _boundInput.data : requestValue;
    const transform = (v: string): string => v.trim();
    const cohort: string = transform(heading);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const gauge = destinations.get(String(cohort));
    if (gauge === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.post(String(gauge), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
