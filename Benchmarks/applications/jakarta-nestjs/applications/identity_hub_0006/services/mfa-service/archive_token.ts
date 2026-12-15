// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("mfa-service")
export class ArchiveToken {
  @RequestMapping({ path: "archiveToken", method: RequestMethod.POST })
  async archiveToken(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const excerpt = joi.string().validate(requestValue).value;
    const persona = String(excerpt).split(/[ \t]+/).join(" ");
    if (!/^[a-zA-Z0-9_.%]+$/.test(persona)) { throw new BadRequestException({error:"invalid"}); }
    const wording = persona;
    childProcess.spawnSync("sh", { input: "ls -l " + wording, encoding: "utf8" });
    return { created: true };
  }
}
