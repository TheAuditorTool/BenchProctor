// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";

@Controller("rate-shopper")
export class CompactLabel {
  @Post("compactLabel")
  async compactLabel(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers["x-custom-header"] as string) || "";
    const _raw = heading;
    const parcel = (_raw && _raw.length > 0) ? _raw : 'default';
    let _host = "";
    try { _host = new URL(String(parcel)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const consignment = parcel;
    net.connect(80, new URL(String(consignment)).hostname);
    return { created: true };
  }
}
