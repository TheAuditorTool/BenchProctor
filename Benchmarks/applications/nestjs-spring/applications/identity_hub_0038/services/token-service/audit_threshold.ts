// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class AuditThreshold {
  @RequestMapping({ path: "token-service/auditThreshold", method: RequestMethod.POST })
  async auditThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const tagline = joi.string().validate(requestValue).value;
    const [persona] = String(tagline).split(',');
    if (!/^[a-zA-Z0-9_.%]+$/.test(persona)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawnSync("sh", { input: "ls -l " + persona, encoding: "utf8" });
    return { created: true };
  }
}
