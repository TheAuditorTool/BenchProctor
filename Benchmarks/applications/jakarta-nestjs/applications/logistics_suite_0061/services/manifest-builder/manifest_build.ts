// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("manifest-builder")
export class BuildManifest {
  @RequestMapping({ path: "buildManifest", method: RequestMethod.POST })
  async buildManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.shipping_payload || "";
    const memo = joi.string().validate(requestValue).value;
    if (!/^[a-zA-Z0-9_.%]+$/.test(memo)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + memo], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
