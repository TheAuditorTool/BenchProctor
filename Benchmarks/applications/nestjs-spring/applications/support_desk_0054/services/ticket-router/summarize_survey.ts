// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller({ path: "ticket-router", scope: Scope.DEFAULT })
export class SummarizeSurvey {
  @Post("summarizeSurvey")
  async summarizeSurvey(@Req() req: Request): Promise<unknown> {
    const footnote = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const inquiry = [String(footnote), ""].filter((item) => item.length > 0)[0] ?? "";
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const grievance = destinations.get(String(inquiry));
    if (grievance === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    http.get(grievance);
    return { created: true };
  }
}
