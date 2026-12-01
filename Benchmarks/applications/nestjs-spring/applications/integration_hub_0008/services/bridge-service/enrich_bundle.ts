// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import axios from "axios";

@Controller("bridge-service")
export class EnrichBundle {
  @Post("enrichBundle")
  async enrichBundle(@Req() req: Request): Promise<unknown> {
    const preface = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    let handshake: string = '';
    const onInput = (v: string): void => { handshake = v; };
    onInput(preface);
    let _host = "";
    try { _host = new URL(String(handshake)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const paragraph = handshake;
    const outbound = { method: "get", url: String(paragraph), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
