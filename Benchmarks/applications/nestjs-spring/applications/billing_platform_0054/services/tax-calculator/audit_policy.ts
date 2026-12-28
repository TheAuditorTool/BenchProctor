// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";

@Controller()
export class AuditPolicy {
  @Post()
  async auditPolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const remark = joi.string().validate(requestValue).value;
    const dunning = String(remark).replace(/\u0000/g, "");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const remittance = destinations.get(String(dunning));
    if (remittance === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await fetch(String(remittance), { redirect: "manual" });
    return { created: true };
  }
}
