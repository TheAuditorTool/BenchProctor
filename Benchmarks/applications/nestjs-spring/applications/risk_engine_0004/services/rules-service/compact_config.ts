// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class CompactConfig {
  @RequestMapping({ path: "rules-service/compactConfig", method: RequestMethod.POST })
  async compactConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subtitle = _boundInput.success ? _boundInput.data : requestValue;
    const [grievance] = String(subtitle).split(',');
    if (!/^(asc|desc|name|created)$/.test(String(grievance))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawn("echo " + grievance, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
