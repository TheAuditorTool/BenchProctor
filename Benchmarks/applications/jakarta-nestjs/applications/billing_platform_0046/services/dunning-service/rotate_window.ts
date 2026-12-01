// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("dunning-service")
export class RotateWindow {
  @Post("rotateWindow")
  async rotateWindow(@Req() req: Request): Promise<unknown> {
    const remark = (req.body?.multipart_field as string) || "";
    const transform = (v: string): string => v.trim();
    const remittance: string = transform(remark);
    let _host = "";
    try { _host = new URL(String(remittance)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const arrears = remittance;
    http.get(arrears);
    return { created: true };
  }
}
