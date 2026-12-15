// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import * as joi from "joi";

@Controller({ path: "schedule-service", scope: Scope.DEFAULT })
export class FormatIndex {
  @Post("formatIndex")
  async formatIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const subject = joi.string().validate(requestValue).value;
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(subject));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const addendum = _parsed.data;
    childProcess.spawnSync("sh", { input: "ls -l " + addendum, encoding: "utf8" });
    return { created: true };
  }
}
