// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller()
export class SummarizeConversion {
  @Post()
  async summarizeConversion(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const preface = joi.string().validate(requestValue).value;
    const addendum = [String(preface), ""].filter((item) => item.length > 0)[0] ?? "";
    let _origin = "";
    try { const _target = new URL(String(addendum)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await axios.head(String(addendum), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
