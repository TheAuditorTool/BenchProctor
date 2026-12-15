// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller({ path: "presence-hub", scope: Scope.DEFAULT })
export class ReconcileSummary {
  @Post("reconcileSummary/:id")
  async reconcileSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const headline = _boundInput.success ? _boundInput.data : requestValue;
    const chunks: string[] = [];
    chunks.push(String(headline));
    const heading = chunks.join("");
    const footnote = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(heading));
    await fetch(String(footnote), { redirect: "manual" });
    return { created: true };
  }
}
