// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller({ path: "alert-router", scope: Scope.DEFAULT })
export class AuditTrace {
  @Post("auditTrace")
  async auditTrace(@Req() req: Request): Promise<unknown> {
    const tagline = process.env.TELEMETRY_INPUT_0029 || "";
    const payload = { raw: tagline, get value() { return String(this.raw).normalize("NFC"); } };
    const gauge = payload.value;
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(gauge)) { throw new BadRequestException({error:"invalid"}); }
    const cohort = gauge;
    const fileContent = fs.readFileSync("/var/app/data/" + cohort, "utf8");
    return fileContent;
  }
}
