// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller({ path: "catalog-api", scope: Scope.DEFAULT })
export class PublishAllocation {
  @Post("publishAllocation")
  async publishAllocation(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const summary = _boundInput.success ? _boundInput.data : requestValue;
    const restock = summary != null ? summary : '';
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const backorder = destinations.get(String(restock));
    if (backorder === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(backorder), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
