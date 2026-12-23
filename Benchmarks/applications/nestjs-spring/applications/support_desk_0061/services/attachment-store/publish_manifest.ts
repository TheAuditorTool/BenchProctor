// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import * as joi from "joi";

@Controller()
export class PublishManifest {
  @RequestMapping({ path: "attachment-store/publishManifest", method: RequestMethod.POST })
  async publishManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const preface = joi.string().validate(requestValue).value;
    const _raw = preface;
    const inquiry = (_raw && _raw.length > 0) ? _raw : 'default';
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(inquiry));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const grievance = _parsed.data;
    childProcess.spawnSync("sh", { input: "ls -l " + grievance, encoding: "utf8" });
    return { created: true };
  }
}
