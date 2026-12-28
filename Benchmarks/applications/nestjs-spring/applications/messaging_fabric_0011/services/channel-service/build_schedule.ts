// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller({ path: "channel-service", scope: Scope.DEFAULT })
export class BuildSchedule {
  @Post("buildSchedule")
  async buildSchedule(@Req() req: Request): Promise<unknown> {
    const headline = (req.headers.authorization as string) || "";
    const text: string = String(headline);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const bulletin: string = collected.join('');
    let _origin = "";
    try { const _target = new URL(String(bulletin)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await axios.head(String(bulletin), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
