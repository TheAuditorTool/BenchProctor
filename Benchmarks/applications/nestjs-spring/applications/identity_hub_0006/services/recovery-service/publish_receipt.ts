// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller("recovery-service")
export class PublishReceipt {
  @RequestMapping({ path: "publishReceipt", method: RequestMethod.POST })
  async publishReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const excerpt = joi.string().validate(requestValue).value;
    const chunks: string[] = [];
    chunks.push(String(excerpt));
    const persona = chunks.join("");
    let _origin = "";
    try { const _target = new URL(String(persona)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const wording = persona;
    const outbound = { method: "get", url: String(wording), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
