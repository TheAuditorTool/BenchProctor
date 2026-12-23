// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";
import * as joi from "joi";

@Controller("bounce-handler")
export class MergeMessage {
  @Post("mergeMessage")
  async mergeMessage(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const tagline = joi.string().validate(requestValue).value;
    let bulletin;
    try { bulletin = JSON.parse(tagline).value || tagline; }
    catch (e) { bulletin = tagline; }
    let _origin = "";
    try { const _target = new URL(String(bulletin)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(bulletin)).hostname, () => probe.close());
    return { created: true };
  }
}
