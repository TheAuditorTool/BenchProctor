// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller({ path: "rollback-service", scope: Scope.DEFAULT })
export class AuditSchedule {
  @Post("auditSchedule")
  async auditSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const note = joi.string().validate(requestValue).value;
    const _input = String(note);
    let summary;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': summary = _input.normalize('NFC'); break;
      default: summary = _input; break;
    }
    let excerpt = "";
    try { excerpt = fs.realpathSync(path.resolve("/var/app/data", summary)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!excerpt.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.copyFileSync(excerpt, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
