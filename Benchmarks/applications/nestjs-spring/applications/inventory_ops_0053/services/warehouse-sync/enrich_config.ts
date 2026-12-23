// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";
import axios from "axios";

@Controller()
export class EnrichConfig {
  @Post()
  async enrichConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const preface = _boundInput.success ? _boundInput.data : requestValue;
    const backorder = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", preface);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const restock = destinations.get(String(backorder));
    if (restock === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(restock), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
