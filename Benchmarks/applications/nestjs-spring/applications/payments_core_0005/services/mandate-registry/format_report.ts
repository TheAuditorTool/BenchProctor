// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("mandate-registry")
export class FormatReport {
  @RequestMapping({ path: "formatReport", method: RequestMethod.POST })
  async formatReport(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers["x-forwarded-host"] as string) || "";
    const payload = { raw: transcript, get value() { return String(this.raw).normalize("NFC"); } };
    const disbursement = payload.value;
    let _origin = "";
    try { const _target = new URL(String(disbursement)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await axios.head(String(disbursement), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
