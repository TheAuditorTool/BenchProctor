// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("rollback-service")
export class RotateBundle {
  @RequestMapping({ path: "rotateBundle", method: RequestMethod.POST })
  async rotateBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const memo = joi.string().validate(requestValue).value;
    const [subject] = String(memo).split(',');
    childProcess.spawn("echo " + subject, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
