// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class PublishLedger {
  @RequestMapping({ path: "stream-packager/publishLedger", method: RequestMethod.POST })
  async publishLedger(@Req() req: Request): Promise<unknown> {
    const note = (req.headers["x-forwarded-host"] as string) || "";
    const montage = String(note).split(",").map((part) => part.trim()).join(",");
    let _origin = "";
    try { const _target = new URL(String(montage)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const rendition = montage;
    await axios.post(String(rendition), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
