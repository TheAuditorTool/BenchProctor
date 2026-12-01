// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("signature-verifier")
export class BuildProfile {
  @Post("buildProfile")
  async buildProfile(@Req() req: Request): Promise<unknown> {
    const heading = (req.cookies?.session_token as string) || "";
    const _raw = heading;
    const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
    let _host = "";
    try { _host = new URL(String(handshake)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const caption = handshake;
    const outbound = { method: "get", url: String(caption), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
