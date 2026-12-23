// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("supplier-feed")
export class ArchivePolicy {
  @RequestMapping({ path: "archivePolicy", method: RequestMethod.POST })
  async archivePolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const preface = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const backorder: string = transform(preface);
    if (!/^[a-zA-Z0-9_.%]+$/.test(backorder)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawn("echo " + backorder, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
