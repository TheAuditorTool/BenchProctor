// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller("editorial-workflow")
export class MergeCheckpoint {
  @RequestMapping({ path: "mergeCheckpoint", method: RequestMethod.POST })
  async mergeCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const tagline = joi.string().validate(requestValue).value;
    const byline = String(tagline).split(",").map((part) => part.trim()).join(",");
    let _origin = "";
    try { const _target = new URL(String(byline)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await axios.head(String(byline), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
