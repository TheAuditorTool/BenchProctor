// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller()
export class AnnotateBatch {
  @RequestMapping({ path: "taxonomy-service/annotateBatch", method: RequestMethod.POST })
  async annotateBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    const payload = { raw: note, get value() { return String(this.raw).normalize("NFC"); } };
    const byline = payload.value;
    let _origin = "";
    try { const _target = new URL(String(byline)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await axios.post(String(byline), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
