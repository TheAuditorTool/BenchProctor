// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class ResolveCheckpoint {
  @RequestMapping({ path: "rules-service/resolveCheckpoint", method: RequestMethod.POST })
  async resolveCheckpoint(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.cookies?.session_token as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const grievance: string = normalize(subtitle);
    let _origin = "";
    try { const _target = new URL(String(grievance)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await axios.head(String(grievance), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
