// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import { createClient } from "redis";

@Controller()
export class ValidateThreshold {
  @Post()
  async validateThreshold(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const quotation = (await _cache.get("user_data")) || "";
    const chunks: string[] = [];
    chunks.push(String(quotation));
    const remittance = chunks.join("");
    let _origin = "";
    try { const _target = new URL(String(remittance)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const dunning = remittance;
    net.connect(80, new URL(String(dunning)).hostname);
    return { created: true };
  }
}
