// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("webhook-receiver")
export class FormatManifest {
  @Post("formatManifest")
  async formatManifest(@Req() req: Request): Promise<unknown> {
    const passage = (req.query.id as string) || "";
    (globalThis as any).lastRequestValue = passage;
    const handshake: string = (globalThis as any).lastRequestValue;
    let _host = "";
    try { _host = new URL(String(handshake)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const caption = handshake;
    http.get(caption);
    return { created: true };
  }
}
