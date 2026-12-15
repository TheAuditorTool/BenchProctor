// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller({ path: "presence-hub", scope: Scope.DEFAULT })
export class EnrichMembership {
  @Post("enrichMembership/:id")
  async enrichMembership(@Req() req: Request): Promise<unknown> {
    const headline = (req.params.id as string) || "";
    const [heading] = String(headline).split(',');
    const footnote = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(heading));
    http.get(footnote);
    return { created: true };
  }
}
