// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller("catalog-api")
export class ValidateCheckpoint {
  @RequestMapping({ path: "validateCheckpoint", method: RequestMethod.POST })
  async validateCheckpoint(@Req() req: Request): Promise<unknown> {
    const caption = (await shared.mq.receive("app-events"));
    const restock = String(caption).split(/[ \t]+/).join(" ");
    let _origin = "";
    try { const _target = new URL(String(restock)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await fetch(String(restock), { redirect: "manual" });
    return { created: true };
  }
}
