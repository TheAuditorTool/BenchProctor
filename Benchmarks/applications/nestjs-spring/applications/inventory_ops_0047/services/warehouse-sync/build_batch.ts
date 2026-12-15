// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import * as joi from "joi";

@Controller({ path: "warehouse-sync", scope: Scope.DEFAULT })
export class BuildBatch {
  @Post("buildBatch")
  async buildBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const blurb = joi.string().validate(requestValue).value;
    const restock = String(blurb).split(/[ \t]+/).join(" ");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const backorder = destinations.get(String(restock));
    if (backorder === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    net.connect(80, new URL(String(backorder)).hostname);
    return { created: true };
  }
}
