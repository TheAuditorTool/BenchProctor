// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as joi from "joi";

@Controller({ path: "ticket-router", scope: Scope.DEFAULT })
export class BuildManifest {
  @Post("buildManifest")
  async buildManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const footnote = joi.string().validate(requestValue).value;
    const fields = new Map([["value", String(footnote)]]);
    const inquiry = fields.get("value") ?? "";
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const grievance = destinations.get(String(inquiry));
    if (grievance === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    http.get(grievance);
    return { created: true };
  }
}
