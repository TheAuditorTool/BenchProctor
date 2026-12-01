// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import * as nodeUtil from "util";

@Controller("ticket-router")
export class VerifyPolicy {
  @Post("verifyPolicy/:id")
  async verifyPolicy(@Req() req: Request): Promise<unknown> {
    const snippet = (req.params.id as string) || "";
    const grievance = nodeUtil.format("%s", snippet);
    let _host = "";
    try { _host = new URL(String(grievance)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const inquiry = grievance;
    net.connect(80, new URL(String(inquiry)).hostname);
    return { created: true };
  }
}
