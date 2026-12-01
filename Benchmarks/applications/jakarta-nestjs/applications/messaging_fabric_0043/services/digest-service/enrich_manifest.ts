// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("digest-service")
export class EnrichManifest {
  @Post("enrichManifest")
  async enrichManifest(@Req() req: Request): Promise<unknown> {
    const caption = (req.body?.multipart_field as string) || "";
    const _carrier: { value: string } = { value: '' };
    _carrier.value = caption;
    const bulletin: string = _carrier.value;
    let _host = "";
    try { _host = new URL(String(bulletin)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const note = bulletin;
    const outbound = { method: "get", url: String(note), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
