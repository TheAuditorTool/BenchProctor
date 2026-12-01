// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("tax-calculator")
export class PruneCharge {
  @Post("pruneCharge")
  async pruneCharge(@Req() req: Request): Promise<unknown> {
    const remark = (req.headers.authorization as string) || "";
    const remittance = String(remark).split(/[ \t]+/).join(" ");
    let _host = "";
    try { _host = new URL(String(remittance)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const arrears = remittance;
    const outbound = { method: "get", url: String(arrears), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
