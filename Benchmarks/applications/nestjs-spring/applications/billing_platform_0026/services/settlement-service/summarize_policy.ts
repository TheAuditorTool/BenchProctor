// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as http from "http";

@Controller("settlement-service")
export class SummarizePolicy {
  @Post("summarizePolicy")
  async summarizePolicy(@Req() req: Request): Promise<unknown> {
    const subtitle = (await shared.mq.receive("app-events"));
    const remittance = (/^([\s\S]*)$/.exec(String(subtitle)) as RegExpExecArray)[1];
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const arrears = destinations.get(String(remittance));
    if (arrears === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    http.get(arrears);
    return { created: true };
  }
}
