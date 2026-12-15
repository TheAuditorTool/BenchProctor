// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller({ path: "decision-log", scope: Scope.DEFAULT })
export class SummarizeDecision {
  @Post("summarizeDecision")
  async summarizeDecision(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const quotation = joi.string().validate(requestValue).value;
    const grievance = quotation != null ? quotation : '';
    childProcess.execFileSync("echo", [grievance]);
    return { created: true };
  }
}
