// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as http from "http";

@Controller("metadata-index")
export class AnnotateConfig {
  @Post("annotateConfig")
  async annotateConfig(@Req() req: Request): Promise<unknown> {
    const citation = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const _carrier: { value: string } = { value: '' };
    _carrier.value = citation;
    const montage: string = _carrier.value;
    let _host = "";
    try { _host = new URL(String(montage)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const rendition = montage;
    http.get(rendition);
    return { created: true };
  }
}
