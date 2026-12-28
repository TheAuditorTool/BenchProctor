// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as zod from "zod";

@Controller()
export class ReconcileCheckpoint {
  @Post()
  async reconcileCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const summary = _boundInput.success ? _boundInput.data : requestValue;
    const chunks: string[] = [];
    chunks.push(String(summary));
    const grievance = chunks.join("");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const verdict = destinations.get(String(grievance));
    if (verdict === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    http.get(verdict);
    return { created: true };
  }
}
