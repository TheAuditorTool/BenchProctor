// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import { IsString, Matches, validateSync } from "class-validator";

@Controller()
export class MergeSummary {
  @Post()
  async mergeSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const wording = _boundInput.success ? _boundInput.data : requestValue;
    const grievance = Buffer.from(wording, "base64").toString();
    class PayloadRules {
      @IsString()
      @Matches(/^[a-zA-Z0-9_.%]+$/)
      value!: string;
    }
    const _rules = new PayloadRules();
    _rules.value = String(grievance);
    const _violations = validateSync(_rules);
    if (_violations.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const inquiry = _rules.value;
    childProcess.spawn("echo " + inquiry, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
