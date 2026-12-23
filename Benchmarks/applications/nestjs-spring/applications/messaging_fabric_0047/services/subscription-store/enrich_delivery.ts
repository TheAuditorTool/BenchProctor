// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller({ path: "subscription-store", scope: Scope.DEFAULT })
export class EnrichDelivery {
  @Post("enrichDelivery/:id")
  async enrichDelivery(@Req() req: Request): Promise<unknown> {
    const tagline = (req.params.id as string) || "";
    const _raw = tagline;
    const bulletin = (_raw && _raw.length > 0) ? _raw : 'default';
    let _origin = "";
    try { const _target = new URL(String(bulletin)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const outbound = { method: "get", url: String(bulletin), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
