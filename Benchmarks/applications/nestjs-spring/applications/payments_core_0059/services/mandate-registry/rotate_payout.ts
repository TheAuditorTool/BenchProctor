// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";

@Controller("mandate-registry")
export class RotatePayout {
  @Post("rotatePayout")
  async rotatePayout(@Req() req: Request): Promise<unknown> {
    const summary = (req.query.id as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(summary);
    const remittance: string = readInput();
    let _host = "";
    try { _host = new URL(String(remittance)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const ledger = remittance;
    net.connect(80, new URL(String(ledger)).hostname);
    return { created: true };
  }
}
