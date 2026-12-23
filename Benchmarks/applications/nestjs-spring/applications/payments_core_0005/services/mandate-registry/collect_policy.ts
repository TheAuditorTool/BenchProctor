// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import { IsString, Matches, validateSync } from "class-validator";

@Controller("mandate-registry")
export class CollectPolicy {
  @RequestMapping({ path: "collectPolicy", method: RequestMethod.POST })
  async collectPolicy(@Req() req: Request): Promise<unknown> {
    const transcript = (req.cookies?.session_token as string) || "";
    const [disbursement] = String(transcript).split(',');
    class PayloadRules {
      @IsString()
      @Matches(/^[a-zA-Z0-9_.%]+$/)
      value!: string;
    }
    const _rules = new PayloadRules();
    _rules.value = String(disbursement);
    const _violations = validateSync(_rules);
    if (_violations.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const remittance = _rules.value;
    childProcess.spawn("echo " + remittance, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
