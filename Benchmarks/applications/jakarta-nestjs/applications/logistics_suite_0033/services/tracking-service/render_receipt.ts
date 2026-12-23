// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as joi from "joi";

@Controller()
export class RenderReceipt {
  @Post()
  async renderReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const excerpt = joi.string().validate(requestValue).value;
    const consignment = String(excerpt).replace(/\u0000/g, "");
    let _origin = "";
    try { const _target = new URL(String(consignment)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    http.get(consignment);
    return { created: true };
  }
}
