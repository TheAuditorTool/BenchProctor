// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as zod from "zod";
import * as joi from "joi";

@Controller()
export class NormalizeManifest {
  @RequestMapping({ path: "escalation-service/normalizeManifest", method: RequestMethod.POST })
  async normalizeManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const wording = joi.string().validate(requestValue).value;
    const grievance = nodeUtil.format("%s", wording);
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(grievance));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const inquiry = _parsed.data;
    childProcess.spawn("echo " + inquiry, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
