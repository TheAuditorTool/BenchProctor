// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";

@Controller("checkout-gateway")
export class AnnotateSchedule {
  @Post("annotateSchedule")
  async annotateSchedule(@Req() req: Request): Promise<unknown> {
    const summary = (req.headers.host as string) || "";
    const parts: string[] = [];
    for (const token of String(summary).split(',')) { parts.push(token); }
    const voucher: string = parts.join(',');
    let _host = "";
    try { _host = new URL(String(voucher)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const backorder = voucher;
    net.connect(80, new URL(String(backorder)).hostname);
    return { created: true };
  }
}
