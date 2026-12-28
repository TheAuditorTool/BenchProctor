// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller({ path: "ledger-sync", scope: Scope.DEFAULT })
export class PostLedgerEntry {
  @Post("postLedgerEntry")
  async postLedgerEntry(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.billing_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const arrears = _boundInput.success ? _boundInput.data : requestValue;
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const dunning = destinations.get(String(arrears));
    if (dunning === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(dunning), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
