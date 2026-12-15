// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller("audit-log")
export class EnrichTenant {
  @Post("enrichTenant")
  async enrichTenant(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const subject = joi.string().validate(requestValue).value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const persona: string = normalize(subject);
    let _origin = "";
    try { const _target = new URL(String(persona)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const handshake = persona;
    await axios.head(String(handshake), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
