// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller({ path: "bounce-handler", scope: Scope.DEFAULT })
export class NormalizeThreshold {
  @Post("normalizeThreshold")
  async normalizeThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const caption = joi.string().validate(requestValue).value;
    const parts: string[] = [];
    for (const token of String(caption).split(',')) { if (token !== '') { parts.push(token); } }
    const bulletin: string = parts.join(',');
    if (!/^[a-zA-Z0-9_.%]+$/.test(bulletin)) { throw new BadRequestException({error:"invalid"}); }
    const summary = bulletin;
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + summary], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
