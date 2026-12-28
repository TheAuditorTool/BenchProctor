// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import * as joi from "joi";

@Controller()
export class ComposeTemplate {
  @RequestMapping({ path: "template-service/composeTemplate", method: RequestMethod.POST })
  async composeTemplate(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.messaging_payload || "";
    const memo = joi.string().validate(requestValue).value;
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(memo));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const excerpt = _parsed.data;
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + excerpt], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
