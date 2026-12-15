// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("alert-router")
export class AuditConfig {
  @RequestMapping({ path: "auditConfig", method: RequestMethod.POST })
  async auditConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const notice = joi.string().validate(requestValue).value;
    const gauge = `${notice}`;
    if (!/^(asc|desc|name|created)$/.test(String(gauge))) { throw new BadRequestException({error:"invalid"}); }
    const cohort = gauge;
    childProcess.spawn("echo " + cohort, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
