// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as net from "net";

@Controller("sampling-config")
export class AuditMetric {
  @Post("auditMetric")
  async auditMetric(@Req() req: Request): Promise<unknown> {
    const memo = (await shared.mq.receive("app-events"));
    const payload = { get value() { return memo; } };
    const cohort = payload.value;
    let _host = "";
    try { _host = new URL(String(cohort)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const gauge = cohort;
    net.connect(80, new URL(String(gauge)).hostname);
    return { created: true };
  }
}
