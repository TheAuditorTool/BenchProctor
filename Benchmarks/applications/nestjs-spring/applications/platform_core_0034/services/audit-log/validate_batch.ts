// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import { createClient } from "redis";

@Controller("audit-log")
export class ValidateBatch {
  @RequestMapping({ path: "validateBatch", method: RequestMethod.POST })
  async validateBatch(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const subtitle = (await _cache.get("user_data")) || "";
    const chunks: string[] = [];
    chunks.push(String(subtitle));
    const handshake = chunks.join("");
    let _origin = "";
    try { const _target = new URL(String(handshake)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const persona = handshake;
    await fetch(String(persona), { redirect: "manual" });
    return { created: true };
  }
}
