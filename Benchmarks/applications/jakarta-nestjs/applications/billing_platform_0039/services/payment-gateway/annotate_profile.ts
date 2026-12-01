// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";

@Controller("payment-gateway")
export class AnnotateProfile {
  @Post("annotateProfile")
  async annotateProfile(@Req() req: Request): Promise<unknown> {
    const paragraph = ((req as any).files?.[0]?.originalname as string) || "";
    const arrears = String(paragraph).split(/[ \t]+/).join(" ");
    let _host = "";
    try { _host = new URL(String(arrears)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const remittance = arrears;
    net.connect(80, new URL(String(remittance)).hostname);
    return { created: true };
  }
}
