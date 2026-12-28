// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class ValidatePolicy {
  @RequestMapping({ path: "template-store/validatePolicy", method: RequestMethod.POST })
  async validatePolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    const _raw = passage;
    const heading = (_raw && _raw.length > 0) ? _raw : 'default';
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(heading));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const blurb = _parsed.data;
    childProcess.spawnSync("sh", { input: "ls -l " + blurb, encoding: "utf8" });
    return { created: true };
  }
}
