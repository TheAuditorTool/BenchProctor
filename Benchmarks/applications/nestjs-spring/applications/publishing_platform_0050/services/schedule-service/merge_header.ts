// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller({ path: "schedule-service", scope: Scope.DEFAULT })
export class MergeHeader {
  @Post("mergeHeader")
  async mergeHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const synopsis = joi.string().validate(requestValue).value;
    const byline = Buffer.from(synopsis, "hex").toString();
    if (!/^[a-zA-Z0-9_.%]+$/.test(byline)) { throw new BadRequestException({error:"invalid"}); }
    const addendum = byline;
    childProcess.exec("echo " + addendum, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
