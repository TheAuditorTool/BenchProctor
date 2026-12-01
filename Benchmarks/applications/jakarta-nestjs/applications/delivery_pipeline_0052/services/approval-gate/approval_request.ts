// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("approval-gate")
export class RequestApproval {
  @Post("requestApproval")
  async requestApproval(@Req() req: Request): Promise<unknown> {
    const blurb = req.body.delivery_payload || "";
    let _host = "";
    try { _host = new URL(String(blurb)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const preface = blurb;
    const outbound = { method: "get", url: String(preface), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
