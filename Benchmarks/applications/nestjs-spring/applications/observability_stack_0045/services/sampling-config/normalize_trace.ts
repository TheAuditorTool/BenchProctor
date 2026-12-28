// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class NormalizeTrace {
  @RequestMapping({ path: "sampling-config/normalizeTrace", method: RequestMethod.POST })
  async normalizeTrace(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const heading = joi.string().validate(requestValue).value;
    const cohort = String(heading).split(/[ \t]+/).join(" ");
    if (!/^(asc|desc|name|created)$/.test(String(cohort))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.execSync("echo " + cohort);
    return { created: true };
  }
}
