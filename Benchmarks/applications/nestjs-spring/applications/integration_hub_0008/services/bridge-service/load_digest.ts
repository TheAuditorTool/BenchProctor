// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("bridge-service")
export class LoadDigest {
  @Post("loadDigest")
  async loadDigest(@Req() req: Request): Promise<unknown> {
    const preface = (req.headers.authorization as string) || "";
    const payload = { get value() { return preface; } };
    const handshake = payload.value;
    let _host = "";
    try { _host = new URL(String(handshake)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const paragraph = handshake;
    const outbound = { method: "get", url: String(paragraph), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
