// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller("activity-feed")
export class AnnotateLedger {
  @RequestMapping({ path: "annotateLedger", method: RequestMethod.POST })
  async annotateLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const excerpt = _boundInput.success ? _boundInput.data : requestValue;
    const summary: string = await new Promise<string>((resolve) => setImmediate(resolve, String(excerpt)));
    let _origin = "";
    try { const _target = new URL(String(summary)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const quotation = summary;
    await axios.head(String(quotation), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
