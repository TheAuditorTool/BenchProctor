// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller({ path: "session-store", scope: Scope.DEFAULT })
export class ArchiveSummary {
  @Post("archiveSummary")
  async archiveSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subtitle = _requestDoc.value;
    const fields = new Map([["value", String(subtitle)]]);
    const persona = fields.get("value") ?? "";
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const excerpt = destinations.get(String(persona));
    if (excerpt === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(excerpt), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
