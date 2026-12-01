// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("partner-registry")
export class LoadManifest {
  @Post("loadManifest")
  async loadManifest(@Req() req: Request): Promise<unknown> {
    const excerpt = ((req as any).files?.[0]?.originalname as string) || "";
    const handshake = excerpt != null ? excerpt : '';
    let _host = "";
    try { _host = new URL(String(handshake)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const wording = handshake;
    const outbound = { method: "get", url: String(wording), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
