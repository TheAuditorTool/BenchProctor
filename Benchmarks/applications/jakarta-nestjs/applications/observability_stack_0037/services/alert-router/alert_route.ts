// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller({ path: "alert-router", scope: Scope.DEFAULT })
export class RouteAlert {
  @Post("routeAlert")
  async routeAlert(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.telemetry_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const excerpt = _requestDoc.value;
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const cohort = destinations.get(String(excerpt));
    if (cohort === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.create({ baseURL: String(cohort), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
