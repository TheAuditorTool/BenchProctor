// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as joi from "joi";

@Controller("bounce-handler")
export class MergeBundle {
  @Post("mergeBundle")
  async mergeBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const tagline = joi.string().validate(requestValue).value;
    const bulletin = (/^([\s\S]*)$/.exec(String(tagline)) as RegExpExecArray)[1];
    let _origin = "";
    try { const _target = new URL(String(bulletin)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    http.get(bulletin);
    return { created: true };
  }
}
