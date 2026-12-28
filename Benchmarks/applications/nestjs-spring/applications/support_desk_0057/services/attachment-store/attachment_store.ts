// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";

@Controller("attachment-store")
export class StoreAttachment {
  @Post("storeAttachment")
  async storeAttachment(@Req() req: Request): Promise<unknown> {
    const note = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const [grievance] = String(note).split(',');
    const _gateUrl = String(grievance);
    let _gateOrigin = "";
    try { const _gateTarget = new URL(_gateUrl); if (_gateTarget.username === "" && _gateTarget.password === "") { _gateOrigin = _gateTarget.protocol + "//" + _gateTarget.hostname + ":" + (_gateTarget.port || (_gateTarget.protocol === "https:" ? "443" : "80")); } } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (/[\x00-\x20\x7f\\]/.test(_gateUrl) || !/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_gateOrigin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await fetch("http://macro-service:8080/ApplyMacro", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
    return { created: true };
  }
}
