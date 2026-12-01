// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";

@Controller("quota-service")
export class RotateQuota {
  @Post("rotateQuota")
  async rotateQuota(@Req() req: Request): Promise<unknown> {
    const note = (req.headers["x-forwarded-for"] as string) || "";
    const handshake = String(note).replace(/\u0000/g, "");
    let _host = "";
    try { _host = new URL(String(handshake)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const persona = handshake;
    net.connect(80, new URL(String(persona)).hostname);
    return { created: true };
  }
}
