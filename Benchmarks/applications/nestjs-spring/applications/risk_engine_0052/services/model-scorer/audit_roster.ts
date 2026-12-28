// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("model-scorer")
export class AuditRoster {
  @Post("auditRoster/:id")
  async auditRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const memo = _boundInput.success ? _boundInput.data : requestValue;
    const tokens = String(memo).split(',').filter((t) => t.length > 0);
    const verdict = tokens.join(' ');
    if (!/^(asc|desc|name|created)$/.test(String(verdict))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.exec("echo " + verdict, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
