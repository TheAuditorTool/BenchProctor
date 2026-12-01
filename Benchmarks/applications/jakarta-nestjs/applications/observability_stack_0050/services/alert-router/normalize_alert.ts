// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";

@Controller("alert-router")
export class NormalizeAlert {
  @Post("normalizeAlert")
  async normalizeAlert(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.body?.payload as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const gauge: string = normalize(subtitle);
    let _host = "";
    try { _host = new URL(String(gauge)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const cohort = gauge;
    net.connect(80, new URL(String(cohort)).hostname);
    return { created: true };
  }
}
