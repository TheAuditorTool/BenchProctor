// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";

@Controller()
export class SummarizeSnapshot {
  @Post()
  async summarizeSnapshot(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.headers["x-forwarded-host"] as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const verdict: string = normalize(paragraph);
    let _origin = "";
    try { const _target = new URL(String(verdict)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(verdict)).hostname, () => probe.close());
    return { created: true };
  }
}
