// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("member-directory")
export class BuildCheckpoint {
  @Post("buildCheckpoint")
  async buildCheckpoint(@Req() req: Request): Promise<unknown> {
    const heading = (req.body.multipart_field as string) || "";
    const transform = (v: string): string => v.trim();
    const excerpt: string = transform(heading);
    let _host = "";
    try { _host = new URL(String(excerpt)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const snippet = excerpt;
    http.get(snippet);
    return { created: true };
  }
}
