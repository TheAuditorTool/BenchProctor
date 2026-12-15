// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";

@Controller({ path: "decision-log", scope: Scope.DEFAULT })
export class AuditRule {
  @Post("auditRule")
  async auditRule(@Req() req: Request): Promise<unknown> {
    const quotation = process.env.RISK_INPUT_0021 || "";
    const grievance = nodeUtil.format("%s", quotation);
    const resolved = path.resolve("/var/app/data", grievance);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const verdict = resolved;
    fs.writeFileSync(verdict, "data");
    return { created: true };
  }
}
