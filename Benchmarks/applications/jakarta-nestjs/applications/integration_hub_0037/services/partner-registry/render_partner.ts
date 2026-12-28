// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";
import * as joi from "joi";

@Controller()
export class RenderPartner {
  @RequestMapping({ path: "partner-registry/renderPartner", method: RequestMethod.POST })
  async renderPartner(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const heading = joi.string().validate(requestValue).value;
    const formText = String(heading);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const handshake = formData.payload;
    let _origin = "";
    try { const _target = new URL(String(handshake)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(handshake)).hostname, () => probe.close());
    return { created: true };
  }
}
