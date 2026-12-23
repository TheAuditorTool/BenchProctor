// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class CompactSession {
  @RequestMapping({ path: "device-trust/compactSession", method: RequestMethod.POST })
  async compactSession(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const subtitle = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const persona: string = transform(subtitle);
    if (!/^[a-zA-Z0-9_.%]+$/.test(persona)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.execSync("echo " + persona);
    return { created: true };
  }
}
