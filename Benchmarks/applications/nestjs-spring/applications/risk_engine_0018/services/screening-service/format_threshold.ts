// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import Ajv from "ajv";

@Controller({ path: "screening-service", scope: Scope.DEFAULT })
export class FormatThreshold {
  @Post("formatThreshold")
  async formatThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const remark = _requestDoc.value;
    const grievance = (/^([\s\S]*)$/.exec(String(remark)) as RegExpExecArray)[1];
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const verdict = destinations.get(String(grievance));
    if (verdict === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    http.get(verdict);
    return { created: true };
  }
}
