// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";

@Controller("presence-hub")
export class NormalizeWindow {
  @Post("normalizeWindow")
  async normalizeWindow(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.cookies?.session_token as string) || "";
    const pending: string[] = String(synopsis).split(',');
    const collected: string[] = [];
    while (pending.length) { collected.push(pending.shift() ?? ""); }
    const transcript: string = collected.join(',');
    let _host = "";
    try { _host = new URL(String(transcript)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const footnote = transcript;
    net.connect(80, new URL(String(footnote)).hostname);
    return { created: true };
  }
}
