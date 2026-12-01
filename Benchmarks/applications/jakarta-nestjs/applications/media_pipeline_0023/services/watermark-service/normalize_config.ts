// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import axios from "axios";

@Controller("watermark-service")
export class NormalizeConfig {
  @Post("normalizeConfig")
  async normalizeConfig(@Req() req: Request): Promise<unknown> {
    const quotation = (req.headers["x-custom-header"] as string) || "";
    const montage = nodeUtil.format("%s", quotation);
    let _host = "";
    try { _host = new URL(String(montage)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const rendition = montage;
    const outbound = { method: "get", url: String(rendition), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
