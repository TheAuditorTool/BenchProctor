// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("cdn-purge")
export class FetchHeader {
  @RequestMapping({ path: "fetchHeader/:id", method: RequestMethod.POST })
  async fetchHeader(@Req() req: Request): Promise<unknown> {
    const passage = (req.params.id as string) || "";
    const _raw = passage;
    const rendition = (_raw && _raw.length > 0) ? _raw : 'default';
    let _origin = "";
    try { const _target = new URL(String(rendition)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await axios.head(String(rendition), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
