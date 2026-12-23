// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller({ path: "shipping-api", scope: Scope.DEFAULT })
export class ExportReport {
  @Post("exportReport")
  async exportReport(@Req() req: Request): Promise<unknown> {
    const excerpt = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const consignment: string = await new Promise<string>((resolve) => setImmediate(resolve, String(excerpt)));
    let _origin = "";
    try { const _target = new URL(String(consignment)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await fetch(String(consignment), { redirect: "manual" });
    return { created: true };
  }
}
