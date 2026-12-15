// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller({ path: "settlement-service", scope: Scope.DEFAULT })
export class SummarizeCheckpoint {
  @Post("summarizeCheckpoint/:id")
  async summarizeCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const caption = _boundInput.success ? _boundInput.data : requestValue;
    const remittance = String(caption).replace(/\u0000/g, "");
    const dunning = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
    await fetch(String(dunning), { redirect: "manual" });
    return { created: true };
  }
}
