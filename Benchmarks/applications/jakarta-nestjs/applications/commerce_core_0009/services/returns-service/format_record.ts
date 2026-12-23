// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as http from "http";

@Controller({ path: "returns-service", scope: Scope.DEFAULT })
export class FormatRecord {
  @Post("formatRecord")
  async formatRecord(@Req() req: Request): Promise<unknown> {
    const paragraph = (await shared.mq.receive("app-events"));
    const backorder = new TextDecoder("utf-8").decode(Buffer.from(paragraph, "utf-8"));
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const voucher = destinations.get(String(backorder));
    if (voucher === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    http.get(voucher);
    return { created: true };
  }
}
