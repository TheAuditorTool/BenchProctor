// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("alert-triage")
export class ValidateConfig {
  @RequestMapping({ path: "validateConfig", method: RequestMethod.POST })
  async validateConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const memo = _boundInput.success ? _boundInput.data : requestValue;
    if (!/^(asc|desc|name|created)$/.test(String(memo))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.execSync("echo " + memo);
    return { created: true };
  }
}
