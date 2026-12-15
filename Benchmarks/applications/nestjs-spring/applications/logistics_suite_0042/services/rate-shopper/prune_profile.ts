// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as http from "http";

@Controller("rate-shopper")
export class PruneProfile {
  @RequestMapping({ path: "pruneProfile", method: RequestMethod.POST })
  async pruneProfile(@Req() req: Request): Promise<unknown> {
    const blurb = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    let _origin = "";
    try { const _target = new URL(String(blurb)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const parcel = blurb;
    http.get(parcel);
    return { created: true };
  }
}
