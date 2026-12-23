// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";
import * as joi from "joi";

@Controller()
export class CreditWallet {
  @Post()
  async creditWallet(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.payments_payload || "";
    const ledger = joi.string().validate(requestValue).value;
    let _origin = "";
    try { const _target = new URL(String(ledger)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(ledger)).hostname, () => probe.close());
    return { created: true };
  }
}
