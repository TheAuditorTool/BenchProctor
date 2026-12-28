// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import * as joi from "joi";

@Controller({ path: "stream-packager", scope: Scope.DEFAULT })
export class MergeRendition {
  @Post("mergeRendition")
  async mergeRendition(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const rendition = [String(passage), ""].filter((item) => item.length > 0)[0] ?? "";
    let _origin = "";
    try { const _target = new URL(String(rendition)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    net.connect(80, new URL(String(rendition)).hostname);
    return { created: true };
  }
}
