// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import * as zod from "zod";

@Controller({ path: "ledger-sync", scope: Scope.DEFAULT })
export class SummarizeIndex {
  @Post("summarizeIndex/:id")
  async summarizeIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const quotation = _boundInput.success ? _boundInput.data : requestValue;
    const remittance = decodeURIComponent(quotation);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const dunning = destinations.get(String(remittance));
    if (dunning === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    net.connect(80, new URL(String(dunning)).hostname);
    return { created: true };
  }
}
