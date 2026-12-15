// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";

@Controller("attachment-store")
export class ValidateCheckpoint {
  @RequestMapping({ path: "validateCheckpoint", method: RequestMethod.POST })
  async validateCheckpoint(@Req() req: Request): Promise<unknown> {
    const snippet = (req.headers.authorization as string) || "";
    const payload = { raw: snippet, get value() { return String(this.raw).normalize("NFC"); } };
    const inquiry = payload.value;
    let _origin = "";
    try { const _target = new URL(String(inquiry)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const grievance = inquiry;
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(grievance)).hostname, () => probe.close());
    return { created: true };
  }
}
