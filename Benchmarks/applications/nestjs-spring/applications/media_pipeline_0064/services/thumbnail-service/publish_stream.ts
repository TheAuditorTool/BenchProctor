// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("thumbnail-service")
export class PublishStream {
  @Post("publishStream/:id")
  async publishStream(@Req() req: Request): Promise<unknown> {
    const caption = (req.params.id as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(caption);
    const montage: string = readInput();
    let _host = "";
    try { _host = new URL(String(montage)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const rendition = montage;
    http.get(rendition);
    return { created: true };
  }
}
