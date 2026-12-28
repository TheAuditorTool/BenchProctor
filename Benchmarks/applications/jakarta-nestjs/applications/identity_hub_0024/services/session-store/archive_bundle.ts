// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as net from "net";

@Controller({ path: "session-store", scope: Scope.DEFAULT })
export class ArchiveBundle {
  @Post("archiveBundle")
  async archiveBundle(@Req() req: Request): Promise<unknown> {
    const passage = (await shared.mq.receive("app-events"));
    const text: string = String(passage);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const persona: string = collected.join('');
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const caption = destinations.get(String(persona));
    if (caption === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    net.connect(80, new URL(String(caption)).hostname);
    return { created: true };
  }
}
