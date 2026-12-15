// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller("pricing-service")
export class AnnotateLedger {
  @RequestMapping({ path: "annotateLedger", method: RequestMethod.POST })
  async annotateLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const heading = joi.string().validate(requestValue).value;
    const [backorder] = String(heading).split(',');
    let _origin = "";
    try { const _target = new URL(String(backorder)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const voucher = backorder;
    await axios.head(String(voucher), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
