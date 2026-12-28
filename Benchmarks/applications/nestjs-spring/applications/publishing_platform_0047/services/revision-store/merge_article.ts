// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("revision-store")
export class MergeArticle {
  @RequestMapping({ path: "mergeArticle", method: RequestMethod.POST })
  async mergeArticle(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.body.multipart_field as string) || "";
    const byline = synopsis != null ? synopsis : '';
    let _origin = "";
    try { const _target = new URL(String(byline)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await axios.head(String(byline), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
