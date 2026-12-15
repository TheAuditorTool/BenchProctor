// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("token-service")
export class SummarizeReceipt {
  @RequestMapping({ path: "summarizeReceipt", method: RequestMethod.POST })
  async summarizeReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const citation = joi.string().validate(requestValue).value;
    childProcess.spawn("echo " + citation, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
