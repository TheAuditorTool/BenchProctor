// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller({ path: "checkout-gateway", scope: Scope.DEFAULT })
export class EnrichPolicy {
  @Post("enrichPolicy")
  async enrichPolicy(@Req() req: Request): Promise<unknown> {
    const snippet = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const voucher = [String(snippet), ""].filter((item) => item.length > 0)[0] ?? "";
    let _origin = "";
    try { const _target = new URL(String(voucher)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    http.get(voucher);
    return { created: true };
  }
}
