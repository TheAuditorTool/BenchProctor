// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import Ajv from "ajv";

@Controller()
export class PruneDigest {
  @Post()
  async pruneDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const headline = _requestDoc.value;
    const cohort = String(headline).split(/[ \t]+/).join(" ");
    const gauge = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(cohort));
    http.get(gauge);
    return { created: true };
  }
}
