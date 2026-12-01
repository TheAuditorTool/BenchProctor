// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("digest-service")
export class ValidateDelivery {
  @Post("validateDelivery")
  async validateDelivery(@Req() req: Request): Promise<unknown> {
    const memo = (req.body?.variables?.input as string) || "";
    (globalThis as any).lastRequestValue = memo;
    const bulletin: string = (globalThis as any).lastRequestValue;
    let _host = "";
    try { _host = new URL(String(bulletin)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const passage = bulletin;
    http.get(passage);
    return { created: true };
  }
}
