// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("log-shipper")
export class SummarizeSample {
  @RequestMapping({ path: "summarizeSample", method: RequestMethod.POST })
  async summarizeSample(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const preface = joi.string().validate(requestValue).value;
    const gauge = String(preface).split(/[ \t]+/).join(" ");
    childProcess.execFileSync("echo", [gauge]);
    return { created: true };
  }
}
