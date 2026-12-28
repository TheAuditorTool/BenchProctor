// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller("convert-service")
export class FormatLedger {
  @RequestMapping({ path: "formatLedger", method: RequestMethod.POST })
  async formatLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const preface = _requestDoc.value;
    if (!/^[a-zA-Z0-9_.%]+$/.test(preface)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + preface], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
