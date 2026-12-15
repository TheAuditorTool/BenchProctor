// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller({ path: "changelog-builder", scope: Scope.DEFAULT })
export class ResolveRoster {
  @Post("resolveRoster")
  async resolveRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const summary = joi.string().validate(requestValue).value;
    const notice = (/^([\s\S]*)$/.exec(String(summary)) as RegExpExecArray)[1];
    const resolved = path.resolve("/var/app/data", notice);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const wording = resolved;
    fs.unlinkSync(wording);
    return { created: true };
  }
}
