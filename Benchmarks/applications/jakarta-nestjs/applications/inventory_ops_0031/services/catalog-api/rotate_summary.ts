// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as nodeUtil from "util";

@Controller({ path: "catalog-api", scope: Scope.DEFAULT })
export class RotateSummary {
  @Post("rotateSummary")
  async rotateSummary(@Req() req: Request): Promise<unknown> {
    const summary = (req.body?.multipart_field as string) || "";
    const restock = nodeUtil.format("%s", summary);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const backorder = destinations.get(String(restock));
    if (backorder === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    http.get(backorder);
    return { created: true };
  }
}
