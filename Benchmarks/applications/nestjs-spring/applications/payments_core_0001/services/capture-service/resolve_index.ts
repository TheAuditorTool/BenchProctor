// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller({ path: "capture-service", scope: Scope.DEFAULT })
export class ResolveIndex {
  @Post("resolveIndex")
  async resolveIndex(@Req() req: Request): Promise<unknown> {
    const phrase = (req.body?.field as string) || "";
    const text: string = String(phrase);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const remittance: string = collected.join('');
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const ledger = destinations.get(String(remittance));
    if (ledger === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.post(String(ledger), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
