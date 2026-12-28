// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";

@Controller()
export class ResolveConfig {
  @Post()
  async resolveConfig(@Req() req: Request): Promise<unknown> {
    const snippet = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const montage = (/^([\s\S]*)$/.exec(String(snippet)) as RegExpExecArray)[1];
    let _origin = "";
    try { const _target = new URL(String(montage)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(montage)).hostname, () => probe.close());
    return { created: true };
  }
}
