// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("capture-service")
export class FetchCheckpoint {
  @Post("fetchCheckpoint/:id")
  async fetchCheckpoint(@Req() req: Request): Promise<unknown> {
    const tagline = (req.params.id as string) || "";
    const parts: string[] = [];
    for (const token of String(tagline).split(',')) { parts.push(token); }
    const ledger: string = parts.join(',');
    let _host = "";
    try { _host = new URL(String(ledger)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const disbursement = ledger;
    const outbound = { method: "get", url: String(disbursement), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
