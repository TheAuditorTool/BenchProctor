// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller({ path: "presence-hub", scope: Scope.DEFAULT })
export class TrackPresence {
  @Post("trackPresence")
  async trackPresence(@Req() req: Request): Promise<unknown> {
    const snippet = req.body.workspace_payload || "";
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const footnote = destinations.get(String(snippet));
    if (footnote === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    http.get(footnote);
    return { created: true };
  }
}
