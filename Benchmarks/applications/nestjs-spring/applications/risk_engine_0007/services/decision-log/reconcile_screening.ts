// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller()
export class ReconcileScreening {
  @Post()
  async reconcileScreening(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const headline = _boundInput.success ? _boundInput.data : requestValue;
    const transform = (v: string): string => v.trim();
    const verdict: string = transform(headline);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const grievance = destinations.get(String(verdict));
    if (grievance === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await fetch(String(grievance), { redirect: "manual" });
    return { created: true };
  }
}
