// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class BuildRendition {
  @RequestMapping({ path: "watermark-service/buildRendition", method: RequestMethod.POST })
  async buildRendition(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const memo = joi.string().validate(requestValue).value;
    const tokens = String(memo).split(',').filter((t) => t.length > 0);
    const rendition = tokens.join(' ');
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + rendition], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
