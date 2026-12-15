// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller()
export class ResolveRevision {
  @Post()
  async resolveRevision(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const phrase = joi.string().validate(requestValue).value;
    const _input = String(phrase);
    let addendum;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': addendum = _input.normalize('NFC'); break;
      default: addendum = _input; break;
    }
    let _origin = "";
    try { const _target = new URL(String(addendum)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const byline = addendum;
    await axios.head(String(byline), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
