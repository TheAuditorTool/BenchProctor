// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller({ path: "capture-service", scope: Scope.DEFAULT })
export class BuildDispute {
  @Post("buildDispute")
  async buildDispute(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const notice = _boundInput.success ? _boundInput.data : requestValue;
    const disbursement = notice != null ? notice : '';
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(disbursement));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const remittance = _parsed.data;
    childProcess.spawn("echo " + remittance, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
