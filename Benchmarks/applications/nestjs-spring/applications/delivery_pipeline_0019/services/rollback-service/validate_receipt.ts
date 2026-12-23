// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("rollback-service")
export class ValidateReceipt {
  @RequestMapping({ path: "validateReceipt", method: RequestMethod.POST })
  async validateReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const memo = joi.string().validate(requestValue).value;
    const subject = Buffer.from(memo, "hex").toString();
    if (!["ls", "cat", "date", "whoami"].includes(subject)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + subject], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
