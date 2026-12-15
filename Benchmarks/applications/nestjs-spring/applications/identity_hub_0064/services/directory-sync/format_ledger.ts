// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller({ path: "directory-sync", scope: Scope.DEFAULT })
export class FormatLedger {
  @Post("formatLedger")
  async formatLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const persona = String(passage).split(/[ \t]+/).join(" ");
    childProcess.execFile("ls", ["-l", "--", String(persona)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
