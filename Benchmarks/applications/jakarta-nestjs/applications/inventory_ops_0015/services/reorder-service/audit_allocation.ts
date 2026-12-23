// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import * as joi from "joi";

@Controller({ path: "reorder-service", scope: Scope.DEFAULT })
export class AuditAllocation {
  @Post("auditAllocation")
  async auditAllocation(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.multipart_field as string) || "";
    const snippet = joi.string().validate(requestValue).value;
    let _origin = "";
    try { const _target = new URL(String(snippet)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    net.connect(80, new URL(String(snippet)).hostname);
    return { created: true };
  }
}
