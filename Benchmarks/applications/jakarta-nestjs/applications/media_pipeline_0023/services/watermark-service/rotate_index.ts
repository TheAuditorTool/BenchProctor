// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("watermark-service")
export class RotateIndex {
  @Post("rotateIndex")
  async rotateIndex(@Req() req: Request): Promise<unknown> {
    const quotation = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    let montage;
    try { montage = JSON.parse(quotation).value || quotation; }
    catch (e) { montage = quotation; }
    let _host = "";
    try { _host = new URL(String(montage)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const rendition = montage;
    http.get(rendition);
    return { created: true };
  }
}
