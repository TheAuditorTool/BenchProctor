// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";

@Controller({ path: "redaction-service", scope: Scope.DEFAULT })
export class RotateRoster {
  @Post("rotateRoster")
  async rotateRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const memo = joi.string().validate(requestValue).value;
    const addendum = String(memo).split(",").map((part) => part.trim()).join(",");
    let _origin = "";
    try { const _target = new URL(String(addendum)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await fetch(String(addendum), { redirect: "manual" });
    return { created: true };
  }
}
