// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller({ path: "tax-calculator", scope: Scope.DEFAULT })
export class SummarizeBatch {
  @Post("summarizeBatch")
  async summarizeBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const subtitle = joi.string().validate(requestValue).value;
    const remittance = String(subtitle).replace(/\u0000/g, "");
    childProcess.spawnSync("sh", { input: "ls -l " + remittance, encoding: "utf8" });
    return { created: true };
  }
}
