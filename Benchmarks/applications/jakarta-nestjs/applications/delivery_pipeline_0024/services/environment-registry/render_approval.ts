// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller({ path: "environment-registry", scope: Scope.DEFAULT })
export class RenderApproval {
  @Post("renderApproval")
  async renderApproval(@Req() req: Request): Promise<unknown> {
    const passage = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const [heading] = String(passage).split(',');
    let _origin = "";
    try { const _target = new URL(String(heading)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await fetch(String(heading), { redirect: "manual" });
    return { created: true };
  }
}
