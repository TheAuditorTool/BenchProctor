// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("recovery-service")
export class PrunePolicy {
  @RequestMapping({ path: "prunePolicy", method: RequestMethod.POST })
  async prunePolicy(@Req() req: Request): Promise<unknown> {
    const excerpt = (req.headers.authorization as string) || "";
    const persona = String(excerpt).replace(/\u0000/g, "");
    let _origin = "";
    try { const _target = new URL(String(persona)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const wording = persona;
    await axios.head(String(wording), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
