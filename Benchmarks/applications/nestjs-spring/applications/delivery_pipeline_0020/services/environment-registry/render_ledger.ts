// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";
import { createClient } from "redis";

@Controller({ path: "environment-registry", scope: Scope.DEFAULT })
export class RenderLedger {
  @Post("renderLedger")
  async renderLedger(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const summary = (await _cache.get("user_data")) || "";
    const [notice] = String(summary).split(',');
    let _origin = "";
    try { const _target = new URL(String(notice)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const wording = notice;
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(wording)).hostname, () => probe.close());
    return { created: true };
  }
}
