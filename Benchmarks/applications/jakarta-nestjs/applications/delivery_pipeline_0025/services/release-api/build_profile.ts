// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("release-api")
export class BuildProfile {
  @Post("buildProfile")
  async buildProfile(@Req() req: Request): Promise<unknown> {
    const note = (req.body?.payload as string) || "";
    const footnote = String(note).replace(/\u0000/g, "");
    let _host = "";
    try { _host = new URL(String(footnote)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const preface = footnote;
    const outbound = { method: "get", url: String(preface), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
