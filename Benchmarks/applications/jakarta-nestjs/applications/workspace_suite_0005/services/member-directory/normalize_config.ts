// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";

@Controller("member-directory")
export class NormalizeConfig {
  @Post("normalizeConfig")
  async normalizeConfig(@Req() req: Request): Promise<unknown> {
    const citation = (req.body?.field as string) || "";
    let snippet;
    try { snippet = JSON.parse(citation).value || citation; }
    catch (e) { snippet = citation; }
    let _host = "";
    try { _host = new URL(String(snippet)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const caption = snippet;
    net.connect(80, new URL(String(caption)).hostname);
    return { created: true };
  }
}
