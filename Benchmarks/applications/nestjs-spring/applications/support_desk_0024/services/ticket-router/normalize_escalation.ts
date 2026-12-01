// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("ticket-router")
export class NormalizeEscalation {
  @Post("normalizeEscalation")
  async normalizeEscalation(@Req() req: Request): Promise<unknown> {
    const summary = (req.body as string) || "";
    const grievance = String(summary).replace(/\u0000/g, "");
    let _host = "";
    try { _host = new URL(String(grievance)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const inquiry = grievance;
    http.get(inquiry);
    return { created: true };
  }
}
