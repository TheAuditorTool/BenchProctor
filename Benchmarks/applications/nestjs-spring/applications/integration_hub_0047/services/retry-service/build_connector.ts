// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("retry-service")
export class BuildConnector {
  @Post("buildConnector")
  async buildConnector(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers["user-agent"] as string) || "";
    let handshake: string = '';
    const onInput = (v: string): void => { handshake = v; };
    onInput(subtitle);
    let _host = "";
    try { _host = new URL(String(handshake)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const notice = handshake;
    http.get(notice);
    return { created: true };
  }
}
