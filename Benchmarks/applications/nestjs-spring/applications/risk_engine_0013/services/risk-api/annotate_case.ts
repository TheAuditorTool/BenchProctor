// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("risk-api")
export class AnnotateCase {
  @Post("annotateCase")
  async annotateCase(@Req() req: Request): Promise<unknown> {
    const headline = (req.headers["x-forwarded-for"] as string) || "";
    const pending: string[] = String(headline).split(',');
    const collected: string[] = [];
    while (pending.length) { collected.push(pending.shift() ?? ""); }
    const verdict: string = collected.join(',');
    let _host = "";
    try { _host = new URL(String(verdict)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const grievance = verdict;
    const outbound = { method: "get", url: String(grievance), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
