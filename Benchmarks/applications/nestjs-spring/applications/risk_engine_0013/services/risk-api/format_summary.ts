// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as http from "http";

@Controller("risk-api")
export class FormatSummary {
  @Post("formatSummary")
  async formatSummary(@Req() req: Request): Promise<unknown> {
    const headline = (await shared.mq.receive("app-events"));
    let verdict;
    try { verdict = JSON.parse(headline).value || headline; }
    catch (e) { verdict = headline; }
    let _host = "";
    try { _host = new URL(String(verdict)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const grievance = verdict;
    http.get(grievance);
    return { created: true };
  }
}
