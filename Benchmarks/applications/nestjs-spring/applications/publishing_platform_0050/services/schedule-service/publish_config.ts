// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller({ path: "schedule-service", scope: Scope.DEFAULT })
export class PublishConfig {
  @Post("publishConfig")
  async publishConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const synopsis = joi.string().validate(requestValue).value;
    const byline = String(synopsis).split(/[ \t]+/).join(" ");
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + byline], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
