// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";

@Controller({ path: "webhook-receiver", scope: Scope.DEFAULT })
export class RenderHeader {
  @Post("renderHeader")
  async renderHeader(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.body.field as string) || "";
    const text: string = String(synopsis);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const handshake: string = collected.join('');
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const note = destinations.get(String(handshake));
    if (note === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(note)).hostname, () => probe.close());
    return { created: true };
  }
}
