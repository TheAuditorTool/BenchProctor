// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";

@Controller("subscription-store")
export class MergePolicy {
  @Post("mergePolicy")
  async mergePolicy(@Req() req: Request): Promise<unknown> {
    const memo = (req.headers.referer as string) || "";
    const bulletin = String(memo).split(/[ \t]+/).join(" ");
    let _host = "";
    try { _host = new URL(String(bulletin)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const passage = bulletin;
    net.connect(80, new URL(String(passage)).hostname);
    return { created: true };
  }
}
