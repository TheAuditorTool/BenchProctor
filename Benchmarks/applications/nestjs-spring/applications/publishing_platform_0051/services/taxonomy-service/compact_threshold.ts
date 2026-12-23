// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class CompactThreshold {
  @RequestMapping({ path: "taxonomy-service/compactThreshold", method: RequestMethod.POST })
  async compactThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const note = joi.string().validate(requestValue).value;
    const byline = decodeURIComponent(note);
    if (!/^[a-zA-Z0-9_.%]+$/.test(byline)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawnSync("sh", { input: "ls -l " + byline, encoding: "utf8" });
    return { created: true };
  }
}
