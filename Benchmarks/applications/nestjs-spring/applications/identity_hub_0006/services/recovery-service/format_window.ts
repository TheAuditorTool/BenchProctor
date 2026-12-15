// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import { IsString, Matches, validateSync } from "class-validator";
import Ajv from "ajv";

@Controller("recovery-service")
export class FormatWindow {
  @RequestMapping({ path: "formatWindow", method: RequestMethod.POST })
  async formatWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const excerpt = _requestDoc.value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(excerpt).split("\n").forEach(collect);
    const persona: string = lines.join("\n");
    class PayloadRules {
      @IsString()
      @Matches(/^[a-zA-Z0-9_.%]+$/)
      value!: string;
    }
    const _rules = new PayloadRules();
    _rules.value = String(persona);
    const _violations = validateSync(_rules);
    if (_violations.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const wording = _rules.value;
    childProcess.execSync("echo " + wording);
    return { created: true };
  }
}
