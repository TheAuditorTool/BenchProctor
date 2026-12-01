// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("release-api")
export class FetchCanary {
  @Post("fetchCanary")
  async fetchCanary(@Req() req: Request): Promise<unknown> {
    const note = (req.query.id as string) || "";
    const transform = (v: string): string => v.trim();
    const footnote: string = transform(note);
    let _host = "";
    try { _host = new URL(String(footnote)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const preface = footnote;
    http.get(preface);
    return { created: true };
  }
}
