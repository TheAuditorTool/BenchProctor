// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("environment-registry")
export class PublishReceipt {
  @Post("publishReceipt")
  async publishReceipt(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.query.id as string) || "";
    const citation = `${synopsis}`;
    let _host = "";
    try { _host = new URL(String(citation)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const preface = citation;
    http.get(preface);
    return { created: true };
  }
}
