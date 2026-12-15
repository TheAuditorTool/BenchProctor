// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import { IsString, Matches, validateSync } from "class-validator";

@Controller("job-service")
export class EnrichTenant {
  @Post("enrichTenant")
  async enrichTenant(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const blurb = _boundInput.success ? _boundInput.data : requestValue;
    const _raw = blurb;
    const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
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
    childProcess.exec("echo " + persona, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
