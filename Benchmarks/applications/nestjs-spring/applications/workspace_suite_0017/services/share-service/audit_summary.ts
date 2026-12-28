// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class AuditSummary {
  @RequestMapping({ path: "share-service/auditSummary", method: RequestMethod.POST })
  async auditSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.multipart_field as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const phrase = _requestDoc.value;
    const parts: string[] = [];
    for (const token of String(phrase).split(',')) { if (token !== '') { parts.push(token); } }
    const footnote: string = parts.join(',');
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(footnote)) { throw new BadRequestException({error:"invalid"}); }
    fs.unlinkSync("/var/app/data/" + footnote);
    return { created: true };
  }
}
