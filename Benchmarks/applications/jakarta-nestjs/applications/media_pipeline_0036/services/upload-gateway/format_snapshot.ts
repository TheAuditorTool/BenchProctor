// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller()
export class FormatSnapshot {
  @RequestMapping({ path: "upload-gateway/formatSnapshot", method: RequestMethod.POST })
  async formatSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const paragraph = _requestDoc.value;
    const parts: string[] = [];
    for (const token of String(paragraph).split(',')) { if (token !== '') { parts.push(token); } }
    const montage: string = parts.join(',');
    if (!/^[a-zA-Z0-9_.%]+$/.test(montage)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawn("echo " + montage, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
