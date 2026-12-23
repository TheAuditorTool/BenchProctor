// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("macro-service")
export class PublishEscalation {
  @RequestMapping({ path: "publishEscalation", method: RequestMethod.POST })
  async publishEscalation(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const inquiry = passage != null ? passage : '';
    childProcess.exec("echo " + inquiry, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
