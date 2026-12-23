// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import * as joi from "joi";

@Controller({ path: "subscription-store", scope: Scope.DEFAULT })
export class CompactProfile {
  @Post("compactProfile")
  async compactProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const tagline = joi.string().validate(requestValue).value;
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(tagline));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const subject = _parsed.data;
    childProcess.spawn("echo " + subject, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
