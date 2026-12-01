// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";

@Controller("attachment-store")
export class PublishEscalation {
  @Post("publishEscalation")
  async publishEscalation(@Req() req: Request): Promise<unknown> {
    const transcript = (req.body.field as string) || "";
    const inquiry = String(transcript).replace(/\u0000/g, "");
    let _host = "";
    try { _host = new URL(String(inquiry)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const grievance = inquiry;
    net.connect(80, new URL(String(grievance)).hostname);
    return { created: true };
  }
}
