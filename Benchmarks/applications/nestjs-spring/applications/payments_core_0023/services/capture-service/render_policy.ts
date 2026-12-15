// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class RenderPolicy {
  @Post()
  async renderPolicy(@Req() req: Request): Promise<unknown> {
    const headline = (req.cookies?.session_token as string) || "";
    const _obj: Record<string, string> = { payload: headline };
    const _field: string = ['content', 'payload'].find((name) => name in _obj) ?? 'payload';
    const disbursement: string = _obj[_field];
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const ledger = destinations.get(String(disbursement));
    if (ledger === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await fetch(String(ledger), { redirect: "manual" });
    return { created: true };
  }
}
