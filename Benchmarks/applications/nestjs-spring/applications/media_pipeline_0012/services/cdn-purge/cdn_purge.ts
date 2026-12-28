// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";

@Controller("cdn-purge")
export class PurgeCdn {
  @RequestMapping({ path: "purgeCdn", method: RequestMethod.POST })
  async purgeCdn(@Req() req: Request): Promise<unknown> {
    const passage = (req.body?.item?.value as string) || "";
    const rendition = String(passage).split(",").map((part) => part.trim()).join(",");
    const _gateUrl = String(rendition);
    let _gateOrigin = "";
    try { const _gateTarget = new URL(_gateUrl); if (_gateTarget.username === "" && _gateTarget.password === "") { _gateOrigin = _gateTarget.protocol + "//" + _gateTarget.hostname + ":" + (_gateTarget.port || (_gateTarget.protocol === "https:" ? "443" : "80")); } } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (/[\x00-\x20\x7f\\]/.test(_gateUrl) || !/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_gateOrigin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await fetch("http://stream-packager:8080/BuildManifest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
    return { created: true };
  }
}
