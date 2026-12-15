// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller({ path: "schedule-service", scope: Scope.DEFAULT })
export class NormalizeArticle {
  @Post("normalizeArticle")
  async normalizeArticle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const subject = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const byline: string = transform(subject);
    childProcess.spawn("echo " + byline, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
