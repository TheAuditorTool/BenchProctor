// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import { IsString, Matches, validateSync } from "class-validator";

@Controller()
export class UpdateProfile {
  @RequestMapping({ path: "profile-api/updateProfile", method: RequestMethod.POST })
  async updateProfile(@Req() req: Request): Promise<unknown> {
    const phrase = req.body.identity_payload || "";
    class PayloadRules {
      @IsString()
      @Matches(/^[a-zA-Z0-9_.%]+$/)
      value!: string;
    }
    const _rules = new PayloadRules();
    _rules.value = String(phrase);
    const _violations = validateSync(_rules);
    if (_violations.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const summary = _rules.value;
    childProcess.spawn("echo " + summary, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
