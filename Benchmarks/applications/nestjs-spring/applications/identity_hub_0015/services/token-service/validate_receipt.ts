// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("token-service")
export class ValidateReceipt {
  @RequestMapping({ path: "validateReceipt", method: RequestMethod.POST })
  async validateReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const citation = joi.string().validate(requestValue).value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const persona: string = normalize(citation);
    if (!["ls", "cat", "date", "whoami"].includes(persona)) { throw new ForbiddenException({error:'forbidden'}); }
    const preface = persona;
    childProcess.execSync("echo " + preface);
    return { created: true };
  }
}
