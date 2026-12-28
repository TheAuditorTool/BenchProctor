// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import { IsString, Matches, validateSync } from "class-validator";

@Controller({ path: "thumbnail-service", scope: Scope.DEFAULT })
export class AuditReport {
  @Post("auditReport")
  async auditReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const tagline = _boundInput.success ? _boundInput.data : requestValue;
    const tokens = String(tagline).split(',').filter((t) => t.length > 0);
    const rendition = tokens.join(' ');
    class PayloadRules {
      @IsString()
      @Matches(/^[a-zA-Z0-9_.%]+$/)
      value!: string;
    }
    const _rules = new PayloadRules();
    _rules.value = String(rendition);
    const _violations = validateSync(_rules);
    if (_violations.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const montage = _rules.value;
    childProcess.spawn("echo " + montage, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
