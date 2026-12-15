// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller()
export class FormatProfile {
  @RequestMapping({ path: "ticket-router/formatProfile", method: RequestMethod.POST })
  async formatProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const tagline = joi.string().validate(requestValue).value;
    const _input = String(tagline);
    let inquiry;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': inquiry = _input.normalize('NFC'); break;
      default: inquiry = _input; break;
    }
    let _origin = "";
    try { const _target = new URL(String(inquiry)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const grievance = inquiry;
    await axios.head(String(grievance), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
