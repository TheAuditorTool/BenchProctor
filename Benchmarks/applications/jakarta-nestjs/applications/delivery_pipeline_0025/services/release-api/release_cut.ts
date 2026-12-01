// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";

@Controller("release-api")
export class CutRelease {
  @Post("cutRelease")
  async cutRelease(@Req() req: Request): Promise<unknown> {
    const heading = req.body.delivery_payload || "";
    let _host = "";
    try { _host = new URL(String(heading)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const preface = heading;
    net.connect(80, new URL(String(preface)).hostname);
    return { created: true };
  }
}
