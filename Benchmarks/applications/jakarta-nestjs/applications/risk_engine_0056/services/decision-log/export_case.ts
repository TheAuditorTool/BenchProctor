// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller()
export class ExportCase {
  @Post()
  async exportCase(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const tagline = _boundInput.success ? _boundInput.data : requestValue;
    let grievance;
    try { grievance = JSON.parse(tagline).value || ""; }
    catch (e) { grievance = String(tagline); }
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const verdict = destinations.get(String(grievance));
    if (verdict === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(verdict), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
