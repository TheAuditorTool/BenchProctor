// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("metadata-index")
export class PruneBatch {
  @Post("pruneBatch")
  async pruneBatch(@Req() req: Request): Promise<unknown> {
    const quotation = (req.headers["x-custom-header"] as string) || "";
    const montage = String(quotation).split(/[ \t]+/).join(" ");
    let _host = "";
    try { _host = new URL(String(montage)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const rendition = montage;
    http.get(rendition);
    return { created: true };
  }
}
