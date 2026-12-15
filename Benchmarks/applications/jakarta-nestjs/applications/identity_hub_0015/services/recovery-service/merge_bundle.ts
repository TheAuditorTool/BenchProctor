// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("recovery-service")
export class MergeBundle {
  @RequestMapping({ path: "mergeBundle", method: RequestMethod.POST })
  async mergeBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const citation = joi.string().validate(requestValue).value;
    const _raw = citation;
    const persona = (_raw && _raw.length > 0) ? _raw : 'default';
    childProcess.spawn("echo " + persona, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
