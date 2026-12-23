// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as zod from "zod";

@Controller("retry-service")
export class ResolveSnapshot {
  @Post("resolveSnapshot")
  async resolveSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const blurb = _boundInput.success ? _boundInput.data : requestValue;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(blurb).split("\n").forEach(collect);
    const handshake: string = lines.join("\n");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const summary = destinations.get(String(handshake));
    if (summary === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    http.get(summary);
    return { created: true };
  }
}
