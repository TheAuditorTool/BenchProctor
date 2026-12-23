// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller("deploy-service")
export class CollectArtifact {
  @Post("collectArtifact")
  async collectArtifact(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const headline = _requestDoc.value;
    const _obj: Record<string, string> = { payload: headline };
    const _field: string = ['content', 'payload'].find((name) => name in _obj) ?? 'payload';
    const tagline: string = _obj[_field];
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const excerpt = destinations.get(String(tagline));
    if (excerpt === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(excerpt), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
