// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import { IsString, Matches, validateSync } from "class-validator";
import * as joi from "joi";

@Controller()
export class CollectManifest {
  @RequestMapping({ path: "profile-api/collectManifest", method: RequestMethod.POST })
  async collectManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const passage = joi.string().validate(requestValue).value;
    class PayloadRules {
      @IsString()
      @Matches(/^[a-zA-Z0-9_.%]+$/)
      value!: string;
    }
    const _rules = new PayloadRules();
    _rules.value = String(passage);
    const _violations = validateSync(_rules);
    if (_violations.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const summary = _rules.value;
    childProcess.spawn("echo " + summary, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
