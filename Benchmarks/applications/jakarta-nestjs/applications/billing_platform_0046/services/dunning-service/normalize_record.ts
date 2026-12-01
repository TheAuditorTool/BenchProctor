// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import { IsString, Matches, validateSync } from "class-validator";

@Controller("dunning-service")
export class NormalizeRecord {
  @Post("normalizeRecord")
  async normalizeRecord(@Req() req: Request): Promise<unknown> {
    const remark = (req.body?.field as string) || "";
    const remittance = String(remark).replace(/\u0000/g, "");
    class PayloadRules {
      @IsString()
      @Matches(/^[a-zA-Z0-9_.%]+$/)
      value!: string;
    }
    const _rules = new PayloadRules();
    _rules.value = String(remittance);
    const _violations = validateSync(_rules);
    if (_violations.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const arrears = _rules.value;
    childProcess.execSync("echo " + arrears);
    return { created: true };
  }
}
