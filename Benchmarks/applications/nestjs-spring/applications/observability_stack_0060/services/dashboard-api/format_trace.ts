// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("dashboard-api")
export class FormatTrace {
  @Post("formatTrace")
  async formatTrace(@Req() req: Request): Promise<unknown> {
    const memo = (req.body?.variables?.input as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const cohort: string = normalize(memo);
    let _host = "";
    try { _host = new URL(String(cohort)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const gauge = cohort;
    const outbound = { method: "get", url: String(gauge), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
