// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class VerifyTicket {
  @RequestMapping({ path: "survey-service/verifyTicket", method: RequestMethod.POST })
  async verifyTicket(@Req() req: Request): Promise<unknown> {
    const heading = (req.body?.multipart_field as string) || "";
    const grievance = decodeURIComponent(heading);
    let _origin = "";
    try { const _target = new URL(String(grievance)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await axios.head(String(grievance), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
