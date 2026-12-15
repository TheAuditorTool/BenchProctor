// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import * as zod from "zod";

@Controller()
export class AuditRule {
  @Post()
  async auditRule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const quotation = _boundInput.success ? _boundInput.data : requestValue;
    const grievance = nodeUtil.format("%s", quotation);
    if (!/^(asc|desc|name|created)$/.test(String(grievance))) { throw new BadRequestException({error:"invalid"}); }
    const verdict = grievance;
    fs.copyFileSync("/var/app/data/" + verdict, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
