// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";
import axios from "axios";

@Controller("quota-service")
export class CompactProfile {
  @Post("compactProfile")
  async compactProfile(@Req() req: Request): Promise<unknown> {
    const note = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const handshake = nodeUtil.format("%s", note);
    let _host = "";
    try { _host = new URL(String(handshake)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const persona = handshake;
    const outbound = { method: "get", url: String(persona), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
