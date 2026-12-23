// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as zod from "zod";

@Controller({ path: "payment-gateway", scope: Scope.DEFAULT })
export class EnrichSummary {
  @Post("enrichSummary")
  async enrichSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const paragraph = _boundInput.success ? _boundInput.data : requestValue;
    const arrears = String(paragraph).split(/[ \t]+/).join(" ");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const remittance = destinations.get(String(arrears));
    if (remittance === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    http.get(remittance);
    return { created: true };
  }
}
