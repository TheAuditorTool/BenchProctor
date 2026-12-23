// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";

@Controller("taxonomy-service")
export class RenderRevision {
  @Post("renderRevision")
  async renderRevision(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subject = _boundInput.success ? _boundInput.data : requestValue;
    const byline = nodeUtil.format("%s", subject);
    const addendum = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(byline));
    await fetch(String(addendum), { redirect: "manual" });
    return { created: true };
  }
}
