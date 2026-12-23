// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class IssueRefund {
  @Post()
  async issueRefund(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.billing_payload || "";
    const dunning = joi.string().validate(requestValue).value;
    childProcess.execFile("echo", [String(dunning)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
