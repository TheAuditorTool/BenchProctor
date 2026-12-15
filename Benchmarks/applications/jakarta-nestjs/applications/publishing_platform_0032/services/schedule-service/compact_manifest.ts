// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller({ path: "schedule-service", scope: Scope.DEFAULT })
export class CompactManifest {
  @Post("compactManifest")
  async compactManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subject = _requestDoc.value;
    const _input = String(subject);
    let byline;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': byline = _input.normalize('NFC'); break;
      default: byline = _input; break;
    }
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const addendum = destinations.get(String(byline));
    if (addendum === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.create({ baseURL: String(addendum), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
