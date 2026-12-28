// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("taxonomy-service")
export class FormatDigest {
  @RequestMapping({ path: "formatDigest", method: RequestMethod.POST })
  async formatDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const transcript = joi.string().validate(requestValue).value;
    const byline = String(transcript).split(/[ \t]+/).join(" ");
    if (!/^[a-zA-Z0-9_.%]+$/.test(byline)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawn("echo " + byline, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
