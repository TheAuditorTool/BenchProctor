// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import Ajv from "ajv";

@Controller("deploy-service")
export class ResolveSnapshot {
  @Post("resolveSnapshot")
  async resolveSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const headline = _requestDoc.value;
    const tagline = nodeUtil.format("%s", headline);
    const excerpt = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(tagline));
    await fetch(String(excerpt), { redirect: "manual" });
    return { created: true };
  }
}
