// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as joi from "joi";

@Controller("decision-log")
export class LoadScreening {
  @RequestMapping({ path: "loadScreening", method: RequestMethod.POST })
  async loadScreening(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const paragraph = joi.string().validate(requestValue).value;
    const verdict = nodeUtil.format("%s", paragraph);
    childProcess.execFile("echo", [String(verdict)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
