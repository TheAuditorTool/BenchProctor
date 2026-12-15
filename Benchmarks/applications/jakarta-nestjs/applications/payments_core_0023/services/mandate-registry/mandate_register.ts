// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import { IsString, Matches, validateSync } from "class-validator";
import Ajv from "ajv";

@Controller({ path: "mandate-registry", scope: Scope.DEFAULT })
export class RegisterMandate {
  @Post("registerMandate")
  async registerMandate(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.payments_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const remittance = _requestDoc.value;
    class PayloadRules {
      @IsString()
      @Matches(/^[a-zA-Z0-9_.%]+$/)
      value!: string;
    }
    const _rules = new PayloadRules();
    _rules.value = String(remittance);
    const _violations = validateSync(_rules);
    if (_violations.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const ledger = _rules.value;
    childProcess.exec("echo " + ledger, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
