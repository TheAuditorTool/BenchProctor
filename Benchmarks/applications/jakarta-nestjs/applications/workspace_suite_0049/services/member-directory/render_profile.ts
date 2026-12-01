// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("member-directory")
export class RenderProfile {
  @Post("renderProfile")
  async renderProfile(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.headers.authorization as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const transcript: string = normalize(synopsis);
    let _host = "";
    try { _host = new URL(String(transcript)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const footnote = transcript;
    const outbound = { method: "get", url: String(footnote), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
