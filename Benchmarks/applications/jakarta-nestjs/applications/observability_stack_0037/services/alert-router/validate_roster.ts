// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller({ path: "alert-router", scope: Scope.DEFAULT })
export class ValidateRoster {
  @Post("validateRoster")
  async validateRoster(@Req() req: Request): Promise<unknown> {
    const snippet = (req.body?.multipart_field as string) || "";
    const _raw = snippet;
    const gauge = (_raw && _raw.length > 0) ? _raw : 'default';
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const cohort = destinations.get(String(gauge));
    if (cohort === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.create({ baseURL: String(cohort), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
