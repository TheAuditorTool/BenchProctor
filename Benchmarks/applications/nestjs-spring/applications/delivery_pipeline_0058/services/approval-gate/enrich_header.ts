// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller({ path: "approval-gate", scope: Scope.DEFAULT })
export class EnrichHeader {
  @Post("enrichHeader")
  async enrichHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const footnote = joi.string().validate(requestValue).value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(footnote).split("\n").forEach(collect);
    const summary: string = lines.join("\n");
    if (!/^[a-zA-Z0-9_.%]+$/.test(summary)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + summary], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
