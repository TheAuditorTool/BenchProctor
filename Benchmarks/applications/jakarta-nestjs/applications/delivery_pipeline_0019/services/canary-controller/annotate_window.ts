// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller({ path: "canary-controller", scope: Scope.DEFAULT })
export class AnnotateWindow {
  @Post("annotateWindow")
  async annotateWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const memo = _boundInput.success ? _boundInput.data : requestValue;
    const [subject] = String(memo).split(',');
    if (!/^[a-zA-Z0-9_.%]+$/.test(subject)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawnSync("sh", { input: "ls -l " + subject, encoding: "utf8" });
    return { created: true };
  }
}
