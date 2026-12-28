// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("device-trust")
export class SummarizeRecord {
  @RequestMapping({ path: "summarizeRecord", method: RequestMethod.POST })
  async summarizeRecord(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.headers["x-forwarded-host"] as string) || "";
    const fields = new Map([["value", String(paragraph)]]);
    const persona = fields.get("value") ?? "";
    let _origin = "";
    try { const _target = new URL(String(persona)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await axios.head(String(persona), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
