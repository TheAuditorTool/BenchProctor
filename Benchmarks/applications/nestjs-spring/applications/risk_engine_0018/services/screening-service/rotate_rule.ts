// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller({ path: "screening-service", scope: Scope.DEFAULT })
export class RotateRule {
  @Post("rotateRule")
  async rotateRule(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const remark = _boundInput.success ? _boundInput.data : requestValue;
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(remark));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const verdict = _parsed.data;
    childProcess.spawn("echo " + verdict, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
