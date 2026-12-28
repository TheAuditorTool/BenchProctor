// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller("model-scorer")
export class MergeThreshold {
  @Post("mergeThreshold")
  async mergeThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const memo = _requestDoc.value;
    const grievance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(memo));
    await fetch(String(grievance), { redirect: "manual" });
    return { created: true };
  }
}
