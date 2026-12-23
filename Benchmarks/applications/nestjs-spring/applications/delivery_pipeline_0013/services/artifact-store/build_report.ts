// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import * as joi from "joi";

@Controller({ path: "artifact-store", scope: Scope.DEFAULT })
export class BuildReport {
  @Post("buildReport")
  async buildReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const caption = joi.string().validate(requestValue).value;
    const tokens = String(caption).split(',').filter((t) => t.length > 0);
    const subject = tokens.join(' ');
    let _origin = "";
    try { const _target = new URL(String(subject)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    net.connect(80, new URL(String(subject)).hostname);
    return { created: true };
  }
}
