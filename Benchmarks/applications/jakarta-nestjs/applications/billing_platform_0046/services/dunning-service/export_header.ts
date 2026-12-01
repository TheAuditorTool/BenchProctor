// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("dunning-service")
export class ExportHeader {
  @Post("exportHeader")
  async exportHeader(@Req() req: Request): Promise<unknown> {
    const remark = (req.headers.host as string) || "";
    const _carrier: { value: string } = { value: '' };
    _carrier.value = remark;
    const remittance: string = _carrier.value;
    let _host = "";
    try { _host = new URL(String(remittance)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const arrears = remittance;
    http.get(arrears);
    return { created: true };
  }
}
