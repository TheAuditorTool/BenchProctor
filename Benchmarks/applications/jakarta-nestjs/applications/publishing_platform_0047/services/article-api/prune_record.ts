// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class PruneRecord {
  @RequestMapping({ path: "article-api/pruneRecord/:id", method: RequestMethod.POST })
  async pruneRecord(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.params.id as string) || "";
    const byline = String(synopsis).replace(/\u0000/g, "");
    let _origin = "";
    try { const _target = new URL(String(byline)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const outbound = { method: "get", url: String(byline), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
