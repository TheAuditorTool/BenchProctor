// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller({ path: "log-shipper", scope: Scope.DEFAULT })
export class MergeWindow {
  @Post("mergeWindow")
  async mergeWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const notice = _boundInput.success ? _boundInput.data : requestValue;
    const gauge = String(notice).replace(/\u0000/g, "");
    let _origin = "";
    try { const _target = new URL(String(gauge)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const cohort = gauge;
    await fetch(String(cohort), { redirect: "manual" });
    return { created: true };
  }
}
