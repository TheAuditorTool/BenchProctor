// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller("document-collab")
export class AnnotateRecord {
  @RequestMapping({ path: "annotateRecord", method: RequestMethod.POST })
  async annotateRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const notice = _requestDoc.value;
    const parts: string[] = [];
    for (const token of String(notice).split(',')) { if (token !== '') { parts.push(token); } }
    const memo: string = parts.join(',');
    if (!/^(asc|desc|name|created)$/.test(String(memo))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.exec("echo " + memo, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
