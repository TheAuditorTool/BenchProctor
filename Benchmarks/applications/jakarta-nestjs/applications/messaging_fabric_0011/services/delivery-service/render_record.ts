// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller({ path: "delivery-service", scope: Scope.DEFAULT })
export class RenderRecord {
  @Post("renderRecord")
  async renderRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const headline = _boundInput.success ? _boundInput.data : requestValue;
    const chunks: string[] = [];
    chunks.push(String(headline));
    const bulletin = chunks.join("");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const excerpt = destinations.get(String(bulletin));
    if (excerpt === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await fetch(String(excerpt), { redirect: "manual" });
    return { created: true };
  }
}
