// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";
import Ajv from "ajv";

@Controller()
export class VerifyRecord {
  @RequestMapping({ path: "catalog-api/verifyRecord", method: RequestMethod.POST })
  async verifyRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const notice = _requestDoc.value;
    const parts: string[] = [];
    for (const token of String(notice).split(',')) { if (token !== '') { parts.push(token); } }
    const backorder: string = parts.join(',');
    let _origin = "";
    try { const _target = new URL(String(backorder)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const restock = backorder;
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(restock)).hostname, () => probe.close());
    return { created: true };
  }
}
