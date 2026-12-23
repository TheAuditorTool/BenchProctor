// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import { IsString, Matches, validateSync } from "class-validator";

@Controller({ path: "dunning-service", scope: Scope.DEFAULT })
export class RotateCheckpoint {
  @Post("rotateCheckpoint")
  async rotateCheckpoint(@Req() req: Request): Promise<unknown> {
    const subject = process.env.BILLING_INPUT_0035 || "";
    const [arrears] = String(subject).split(',');
    class PayloadRules {
      @IsString()
      @Matches(/^[a-zA-Z0-9_.%]+$/)
      value!: string;
    }
    const _rules = new PayloadRules();
    _rules.value = String(arrears);
    const _violations = validateSync(_rules);
    if (_violations.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const dunning = _rules.value;
    childProcess.execSync("echo " + dunning);
    return { created: true };
  }
}
