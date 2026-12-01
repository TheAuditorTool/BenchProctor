// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("partner-registry")
export class ValidateThreshold {
  @Post("validateThreshold")
  async validateThreshold(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.origin as string) || "";
    const transform = (v: string): string => v.trim();
    const handshake: string = transform(subtitle);
    let _host = "";
    try { _host = new URL(String(handshake)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const memo = handshake;
    const outbound = { method: "get", url: String(memo), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
