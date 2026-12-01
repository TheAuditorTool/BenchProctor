// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import { createClient } from "redis";

@Controller("artifact-store")
export class MergeLedger {
  @Post("mergeLedger")
  async mergeLedger(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const synopsis = (await _cache.get("user_data")) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(synopsis);
    const summary: string = readInput();
    let _host = "";
    try { _host = new URL(String(summary)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const headline = summary;
    http.get(headline);
    return { created: true };
  }
}
