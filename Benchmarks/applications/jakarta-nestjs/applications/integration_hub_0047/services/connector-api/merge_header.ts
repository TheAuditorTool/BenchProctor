// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import axios from "axios";

@Controller("connector-api")
export class MergeHeader {
  @Post("mergeHeader")
  async mergeHeader(@Req() req: Request): Promise<unknown> {
    const subtitle = (await shared.mq.receive("app-events"));
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(subtitle);
    const handshake: string = readInput();
    let _host = "";
    try { _host = new URL(String(handshake)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const notice = handshake;
    const outbound = { method: "get", url: String(notice), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
