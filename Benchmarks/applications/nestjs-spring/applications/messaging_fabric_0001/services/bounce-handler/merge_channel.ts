// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("bounce-handler")
export class MergeChannel {
  @Post("mergeChannel")
  async mergeChannel(@Req() req: Request): Promise<unknown> {
    const footnote = (req.body.payload as string) || "";
    let bulletin;
    try { bulletin = JSON.parse(footnote).value || footnote; }
    catch (e) { bulletin = footnote; }
    let _host = "";
    try { _host = new URL(String(bulletin)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const paragraph = bulletin;
    const outbound = { method: "get", url: String(paragraph), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
