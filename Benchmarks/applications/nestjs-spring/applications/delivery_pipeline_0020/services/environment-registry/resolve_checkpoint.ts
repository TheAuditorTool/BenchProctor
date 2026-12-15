// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import Ajv from "ajv";

@Controller({ path: "environment-registry", scope: Scope.DEFAULT })
export class ResolveCheckpoint {
  @Post("resolveCheckpoint")
  async resolveCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const summary = _requestDoc.value;
    const notice: string = shared.passthrough(summary);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const wording = destinations.get(String(notice));
    if (wording === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await fetch(String(wording), { redirect: "manual" });
    return { created: true };
  }
}
