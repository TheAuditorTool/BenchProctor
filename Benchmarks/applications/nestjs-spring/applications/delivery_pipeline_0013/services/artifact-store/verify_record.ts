// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller({ path: "artifact-store", scope: Scope.DEFAULT })
export class VerifyRecord {
  @Post("verifyRecord/:id")
  async verifyRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const caption = _boundInput.success ? _boundInput.data : requestValue;
    const [subject] = String(caption).split(',');
    if (!/^[a-zA-Z0-9_.%]+$/.test(subject)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawnSync("sh", { input: "ls -l " + subject, encoding: "utf8" });
    return { created: true };
  }
}
