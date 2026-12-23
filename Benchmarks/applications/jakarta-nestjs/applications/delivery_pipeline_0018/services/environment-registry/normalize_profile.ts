// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller()
export class NormalizeProfile {
  @RequestMapping({ path: "environment-registry/normalizeProfile", method: RequestMethod.POST })
  async normalizeProfile(@Req() req: Request): Promise<unknown> {
    const headline = (req.headers["x-forwarded-host"] as string) || "";
    const parts: string[] = [];
    for (const token of String(headline).split(',')) { if (token !== '') { parts.push(token); } }
    const tagline: string = parts.join(',');
    let _origin = "";
    try { const _target = new URL(String(tagline)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    http.get(tagline);
    return { created: true };
  }
}
