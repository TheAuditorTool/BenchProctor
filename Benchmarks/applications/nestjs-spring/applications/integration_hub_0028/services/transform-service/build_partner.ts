// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as http from "http";
import * as nodeUtil from "util";

@Controller("transform-service")
export class BuildPartner {
  @Post("buildPartner")
  async buildPartner(@Req() req: Request): Promise<unknown> {
    const memo = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const handshake = nodeUtil.format("%s", memo);
    let _host = "";
    try { _host = new URL(String(handshake)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const footnote = handshake;
    http.get(footnote);
    return { created: true };
  }
}
