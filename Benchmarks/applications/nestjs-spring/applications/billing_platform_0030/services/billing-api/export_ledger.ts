// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("billing-api")
export class ExportLedger {
  @Post("exportLedger")
  async exportLedger(@Req() req: Request): Promise<unknown> {
    const snippet = (req.headers["user-agent"] as string) || "";
    const _carrier: { value: string } = { value: '' };
    _carrier.value = snippet;
    const arrears: string = _carrier.value;
    let _host = "";
    try { _host = new URL(String(arrears)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const remittance = arrears;
    const outbound = { method: "get", url: String(remittance), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
