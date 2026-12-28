// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class AnnotateProfile {
  @RequestMapping({ path: "watermark-service/annotateProfile", method: RequestMethod.POST })
  async annotateProfile(@Req() req: Request): Promise<unknown> {
    const subject = (req.body?.field as string) || "";
    const payload = { raw: subject, get value() { return String(this.raw).normalize("NFC"); } };
    const montage = payload.value;
    let _origin = "";
    try { const _target = new URL(String(montage)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await axios.create({ baseURL: String(montage), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
