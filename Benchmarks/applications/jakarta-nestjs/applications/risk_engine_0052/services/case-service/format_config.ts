// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as zod from "zod";

@Controller({ path: "case-service", scope: Scope.DEFAULT })
export class FormatConfig {
  @Post("formatConfig")
  async formatConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const memo = _boundInput.success ? _boundInput.data : requestValue;
    const chunks: string[] = [];
    chunks.push(String(memo));
    const verdict = chunks.join("");
    const grievance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(verdict));
    http.get(grievance);
    return { created: true };
  }
}
