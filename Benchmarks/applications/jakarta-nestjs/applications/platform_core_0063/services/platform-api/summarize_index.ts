// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("platform-api")
export class SummarizeIndex {
  @Post("summarizeIndex")
  async summarizeIndex(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.body?.variables?.input as string) || "";
    let persona;
    try { persona = JSON.parse(subtitle).value || ""; }
    catch (e) { persona = String(subtitle); }
    let _host = "";
    try { _host = new URL(String(persona)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const handshake = persona;
    const outbound = { method: "get", url: String(handshake), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
