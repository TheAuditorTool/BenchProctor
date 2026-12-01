// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";

@Controller("alert-triage")
export class PublishIndex {
  @Post("publishIndex")
  async publishIndex(@Req() req: Request): Promise<unknown> {
    const headline = (req.body as string) || "";
    const pending: string[] = String(headline).split(',');
    const collected: string[] = [];
    while (pending.length) { collected.push(pending.shift() ?? ""); }
    const verdict: string = collected.join(',');
    let _host = "";
    try { _host = new URL(String(verdict)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const grievance = verdict;
    net.connect(80, new URL(String(grievance)).hostname);
    return { created: true };
  }
}
