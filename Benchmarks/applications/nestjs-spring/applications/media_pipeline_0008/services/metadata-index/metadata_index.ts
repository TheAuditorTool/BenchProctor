// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";

@Controller("metadata-index")
export class IndexMetadata {
  @Post("indexMetadata")
  async indexMetadata(@Req() req: Request): Promise<unknown> {
    const note = (req.body?.item?.value as string) || "";
    const montage = String(note).split(",").map((part) => part.trim()).join(",");
    const _gateUrl = String(montage);
    let _gateOrigin = "";
    try { const _gateTarget = new URL(_gateUrl); if (_gateTarget.username === "" && _gateTarget.password === "") { _gateOrigin = _gateTarget.protocol + "//" + _gateTarget.hostname + ":" + (_gateTarget.port || (_gateTarget.protocol === "https:" ? "443" : "80")); } } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (/[\x00-\x20\x7f\\]/.test(_gateUrl) || !/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_gateOrigin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await fetch("http://stream-packager:8080/BuildManifest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
    return { created: true };
  }
}
