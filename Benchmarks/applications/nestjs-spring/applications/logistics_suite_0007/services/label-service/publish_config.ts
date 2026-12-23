// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import { createClient } from "redis";

@Controller("label-service")
export class PublishConfig {
  @RequestMapping({ path: "publishConfig", method: RequestMethod.POST })
  async publishConfig(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const footnote = (await _cache.get("user_data")) || "";
    const _raw = footnote;
    const consignment = (_raw && _raw.length > 0) ? _raw : 'default';
    let _origin = "";
    try { const _target = new URL(String(consignment)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    http.get(consignment);
    return { created: true };
  }
}
