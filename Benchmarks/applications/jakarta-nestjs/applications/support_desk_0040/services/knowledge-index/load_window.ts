// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller()
export class LoadWindow {
  @Post()
  async loadWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const wording = _boundInput.success ? _boundInput.data : requestValue;
    let grievance;
    try { grievance = JSON.parse(wording).value || ""; }
    catch (e) { grievance = String(wording); }
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const inquiry = destinations.get(String(grievance));
    if (inquiry === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await fetch(String(inquiry), { redirect: "manual" });
    return { created: true };
  }
}
