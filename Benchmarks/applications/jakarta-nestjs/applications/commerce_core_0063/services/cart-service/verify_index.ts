// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nodeUtil from "util";
import axios from "axios";

@Controller()
export class VerifyIndex {
  @RequestMapping({ path: "cart-service/verifyIndex", method: RequestMethod.POST })
  async verifyIndex(@Req() req: Request): Promise<unknown> {
    const snippet = (await shared.mq.receive("app-events"));
    const voucher = nodeUtil.format("%s", snippet);
    let _origin = "";
    try { const _target = new URL(String(voucher)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const backorder = voucher;
    await axios.head(String(backorder), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
