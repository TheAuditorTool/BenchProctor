// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class VerifyMfa {
  @Post()
  async verifyMfa(@Req() req: Request): Promise<unknown> {
    const passage = (req.body as string) || "";
    const persona = String(passage).split(/[ \t]+/).join(" ");
    const _gateUrl = String(persona);
    let _gateOrigin = "";
    try { const _gateTarget = new URL(_gateUrl); if (_gateTarget.username === "" && _gateTarget.password === "") { _gateOrigin = _gateTarget.protocol + "//" + _gateTarget.hostname + ":" + (_gateTarget.port || (_gateTarget.protocol === "https:" ? "443" : "80")); } } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (/[\x00-\x20\x7f\\]/.test(_gateUrl) || !/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_gateOrigin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await fetch("http://session-store:8080/CreateSession", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
    return { created: true };
  }
}
