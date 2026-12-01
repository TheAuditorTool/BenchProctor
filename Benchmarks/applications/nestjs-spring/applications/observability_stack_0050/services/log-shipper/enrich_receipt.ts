// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import axios from "axios";

@Controller("log-shipper")
export class EnrichReceipt {
  @Post("enrichReceipt")
  async enrichReceipt(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.body?.field as string) || "";
    const gauge = nodeUtil.format("%s", subtitle);
    let _host = "";
    try { _host = new URL(String(gauge)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const cohort = gauge;
    const outbound = { method: "get", url: String(cohort), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
