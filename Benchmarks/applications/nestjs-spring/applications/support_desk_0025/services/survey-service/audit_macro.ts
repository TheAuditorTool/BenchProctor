// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller()
export class AuditMacro {
  @RequestMapping({ path: "survey-service/auditMacro", method: RequestMethod.POST })
  async auditMacro(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const heading = _boundInput.success ? _boundInput.data : requestValue;
    const grievance = (/^([\s\S]*)$/.exec(String(heading)) as RegExpExecArray)[1];
    if (!/^(asc|desc|name|created)$/.test(String(grievance))) { throw new BadRequestException({error:"invalid"}); }
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + grievance);
    return { created: true };
  }
}
