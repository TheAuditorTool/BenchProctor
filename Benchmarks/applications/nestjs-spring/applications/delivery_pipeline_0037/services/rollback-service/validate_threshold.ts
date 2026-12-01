// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("rollback-service")
export class ValidateThreshold {
  @Post("validateThreshold")
  async validateThreshold(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.headers.origin as string) || "";
    const _raw = synopsis;
    const summary = (_raw && _raw.length > 0) ? _raw : 'default';
    let _host = "";
    try { _host = new URL(String(summary)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const headline = summary;
    http.get(headline);
    return { created: true };
  }
}
