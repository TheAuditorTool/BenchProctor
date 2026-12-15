// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";
import * as zod from "zod";

@Controller({ path: "channel-service", scope: Scope.DEFAULT })
export class FetchBundle {
  @Post("fetchBundle")
  async fetchBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const caption = _boundInput.success ? _boundInput.data : requestValue;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(caption).split("\n").forEach(collect);
    const bulletin: string = lines.join("\n");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const summary = destinations.get(String(bulletin));
    if (summary === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(summary)).hostname, () => probe.close());
    return { created: true };
  }
}
