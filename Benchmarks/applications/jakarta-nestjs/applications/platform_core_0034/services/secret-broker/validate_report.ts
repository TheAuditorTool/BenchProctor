// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import { IsString, Matches, validateSync } from "class-validator";

@Controller()
export class ValidateReport {
  @RequestMapping({ path: "secret-broker/validateReport", method: RequestMethod.POST })
  async validateReport(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.body?.item?.value as string) || "";
    const handshake = subtitle != null ? subtitle : '';
    class PayloadRules {
      @IsString()
      @Matches(/^[a-zA-Z0-9_.%]+$/)
      value!: string;
    }
    const _rules = new PayloadRules();
    _rules.value = String(handshake);
    const _violations = validateSync(_rules);
    if (_violations.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const persona = _rules.value;
    childProcess.spawn("echo " + persona, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
