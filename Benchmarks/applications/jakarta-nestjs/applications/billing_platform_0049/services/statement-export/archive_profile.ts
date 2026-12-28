// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import { IsString, Matches, validateSync } from "class-validator";
import Ajv from "ajv";

@Controller()
export class ArchiveProfile {
  @Post()
  async archiveProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const citation = _requestDoc.value;
    const [dunning] = String(citation).split(',');
    class PayloadRules {
      @IsString()
      @Matches(/^[a-zA-Z0-9_.%]+$/)
      value!: string;
    }
    const _rules = new PayloadRules();
    _rules.value = String(dunning);
    const _violations = validateSync(_rules);
    if (_violations.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const remittance = _rules.value;
    childProcess.spawnSync("sh", { input: "ls -l " + remittance, encoding: "utf8" });
    return { created: true };
  }
}
