// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("tax-calculator")
export class AuditDigest {
  @Post("auditDigest")
  async auditDigest(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.query.id as string) || "";
    const transform = (v: string): string => v.trim();
    const arrears: string = transform(paragraph);
    let _host = "";
    try { _host = new URL(String(arrears)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const remittance = arrears;
    http.get(remittance);
    return { created: true };
  }
}
