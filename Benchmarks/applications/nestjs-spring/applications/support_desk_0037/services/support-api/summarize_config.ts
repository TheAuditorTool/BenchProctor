// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller({ path: "support-api", scope: Scope.DEFAULT })
export class SummarizeConfig {
  @Post("summarizeConfig")
  async summarizeConfig(@Req() req: Request): Promise<unknown> {
    const tagline = (req.body?.field as string) || "";
    const text: string = String(tagline);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const inquiry: string = collected.join('');
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const grievance = destinations.get(String(inquiry));
    if (grievance === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(grievance), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
