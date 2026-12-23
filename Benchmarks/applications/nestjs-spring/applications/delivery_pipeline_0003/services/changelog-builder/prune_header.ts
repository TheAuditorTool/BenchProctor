// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import axios from "axios";

@Controller({ path: "changelog-builder", scope: Scope.DEFAULT })
export class PruneHeader {
  @Post("pruneHeader")
  async pruneHeader(@Req() req: Request): Promise<unknown> {
    const caption = (await shared.mq.receive("app-events"));
    const headline = (/^([\s\S]*)$/.exec(String(caption)) as RegExpExecArray)[1];
    let _origin = "";
    try { const _target = new URL(String(headline)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await axios.head(String(headline), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
