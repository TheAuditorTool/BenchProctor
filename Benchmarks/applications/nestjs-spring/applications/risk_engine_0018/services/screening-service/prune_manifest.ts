// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller({ path: "screening-service", scope: Scope.DEFAULT })
export class PruneManifest {
  @Post("pruneManifest")
  async pruneManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const remark = _boundInput.success ? _boundInput.data : requestValue;
    const grievance: string = String(remark).split("\n").reduce(function onInput(text: string, line: string, index: number): string { return index === 0 ? line : text + "\n" + line; }, "");
    const verdict = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(grievance));
    await fetch(String(verdict), { redirect: "manual" });
    return { created: true };
  }
}
