// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller({ path: "payments-api", scope: Scope.DEFAULT })
export class BuildManifest {
  @Post("buildManifest")
  async buildManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const passage = _requestDoc.value;
    const parts: string[] = [];
    for (const token of String(passage).split(',')) { if (token !== '') { parts.push(token); } }
    const remittance: string = parts.join(',');
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const disbursement = destinations.get(String(remittance));
    if (disbursement === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await fetch(String(disbursement), { redirect: "manual" });
    return { created: true };
  }
}
