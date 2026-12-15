// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import * as joi from "joi";

@Controller()
export class AuditBatch {
  @RequestMapping({ path: "secret-broker/auditBatch", method: RequestMethod.POST })
  async auditBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.multipart_field as string) || "";
    const subtitle = joi.string().validate(requestValue).value;
    const _raw = subtitle;
    const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
    let _origin = "";
    try { const _target = new URL(String(handshake)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const persona = handshake;
    net.connect(80, new URL(String(persona)).hostname);
    return { created: true };
  }
}
