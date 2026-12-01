// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("sla-monitor")
export class NormalizeMacro {
  @Post("normalizeMacro")
  async normalizeMacro(@Req() req: Request): Promise<unknown> {
    const blurb = (req.body?.variables?.input as string) || "";
    const tokens = String(blurb).split(',').filter((t) => t.length > 0);
    const inquiry = tokens.join(' ');
    let _host = "";
    try { _host = new URL(String(inquiry)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const grievance = inquiry;
    const outbound = { method: "get", url: String(grievance), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
