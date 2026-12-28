// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller({ path: "approval-gate", scope: Scope.DEFAULT })
export class CollectCanary {
  @Post("collectCanary")
  async collectCanary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const synopsis = _requestDoc.value;
    let summary;
    try { summary = JSON.parse(synopsis).value || synopsis; }
    catch (e) { summary = synopsis; }
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const caption = destinations.get(String(summary));
    if (caption === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(caption), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
