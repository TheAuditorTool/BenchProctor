// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller({ path: "environment-registry", scope: Scope.DEFAULT })
export class VerifySnapshot {
  @Post("verifySnapshot")
  async verifySnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const heading: string = normalize(passage);
    if (!/^[a-zA-Z0-9_.%]+$/.test(heading)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.execSync("echo " + heading);
    return { created: true };
  }
}
