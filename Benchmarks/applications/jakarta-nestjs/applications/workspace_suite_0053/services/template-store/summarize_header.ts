// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("template-store")
export class SummarizeHeader {
  @Post("summarizeHeader")
  async summarizeHeader(@Req() req: Request): Promise<unknown> {
    const tagline = (req.query.id as string) || "";
    const [memo] = String(tagline).split(',');
    let _host = "";
    try { _host = new URL(String(memo)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const note = memo;
    const outbound = { method: "get", url: String(note), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
