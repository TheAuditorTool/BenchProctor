// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("partner-registry")
export class CompactCheckpoint {
  @Post("compactCheckpoint")
  async compactCheckpoint(@Req() req: Request): Promise<unknown> {
    const excerpt = ((req as any).files?.[0]?.originalname as string) || "";
    const formData = Object.freeze({ payload: excerpt });
    const handshake = formData.payload;
    let _host = "";
    try { _host = new URL(String(handshake)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const wording = handshake;
    http.get(wording);
    return { created: true };
  }
}
