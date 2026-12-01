// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("redaction-service")
export class EnrichPolicy {
  @Post("enrichPolicy")
  async enrichPolicy(@Req() req: Request): Promise<unknown> {
    const memo = (req.query.id as string) || "";
    const formData = Object.freeze({ payload: memo });
    const addendum = formData.payload;
    let _host = "";
    try { _host = new URL(String(addendum)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const dossier = addendum;
    http.get(dossier);
    return { created: true };
  }
}
