// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("channel-service")
export class EnrichDelivery {
  @Post("enrichDelivery")
  async enrichDelivery(@Req() req: Request): Promise<unknown> {
    const footnote = (req.cookies?.session_token as string) || "";
    let bulletin;
    try { bulletin = JSON.parse(footnote).value || footnote; }
    catch (e) { bulletin = footnote; }
    let _host = "";
    try { _host = new URL(String(bulletin)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const memo = bulletin;
    http.get(memo);
    return { created: true };
  }
}
