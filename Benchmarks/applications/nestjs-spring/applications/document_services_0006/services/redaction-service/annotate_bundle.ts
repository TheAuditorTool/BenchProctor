// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller({ path: "redaction-service", scope: Scope.DEFAULT })
export class AnnotateBundle {
  @Post("annotateBundle/:id")
  async annotateBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const memo = _boundInput.success ? _boundInput.data : requestValue;
    const parts: string[] = [];
    for (const token of String(memo).split(',')) { if (token !== '') { parts.push(token); } }
    const addendum: string = parts.join(',');
    if (!/^[a-zA-Z0-9_.%]+$/.test(addendum)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawn("echo " + addendum, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
