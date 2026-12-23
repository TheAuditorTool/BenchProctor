// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";
import axios from "axios";

@Controller()
export class CompactRoster {
  @Post()
  async compactRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const transcript = _boundInput.success ? _boundInput.data : requestValue;
    const ledger = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", transcript);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const remittance = destinations.get(String(ledger));
    if (remittance === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(remittance), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
