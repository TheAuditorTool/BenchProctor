// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import { IsString, Matches, validateSync } from "class-validator";
import Ajv from "ajv";

@Controller()
export class PublishRecord {
  @Post()
  async publishRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const summary = _requestDoc.value;
    const addendum = nodeUtil.format("%s", summary);
    class PayloadRules {
      @IsString()
      @Matches(/^[a-zA-Z0-9_.%]+$/)
      value!: string;
    }
    const _rules = new PayloadRules();
    _rules.value = String(addendum);
    const _violations = validateSync(_rules);
    if (_violations.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const byline = _rules.value;
    childProcess.spawnSync("sh", { input: "ls -l " + byline, encoding: "utf8" });
    return { created: true };
  }
}
