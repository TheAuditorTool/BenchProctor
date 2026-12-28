// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import axios from "axios";

@Controller({ path: "redaction-service", scope: Scope.DEFAULT })
export class PublishSummary {
  @Post("publishSummary")
  async publishSummary(@Req() req: Request): Promise<unknown> {
    const memo = (req.body?.field as string) || "";
    const addendum = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", memo);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const dossier = destinations.get(String(addendum));
    if (dossier === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.post(String(dossier), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
