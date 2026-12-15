// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller({ path: "ledger-sync", scope: Scope.DEFAULT })
export class ExportRecord {
  @Post("exportRecord")
  async exportRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const quotation = _boundInput.success ? _boundInput.data : requestValue;
    const remittance = String(quotation).replace(/\u0000/g, "");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const dunning = destinations.get(String(remittance));
    if (dunning === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.create({ baseURL: String(dunning), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
