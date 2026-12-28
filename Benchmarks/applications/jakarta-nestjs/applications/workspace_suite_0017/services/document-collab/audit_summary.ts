// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller()
export class AuditSummary {
  @RequestMapping({ path: "document-collab/auditSummary", method: RequestMethod.POST })
  async auditSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const phrase = joi.string().validate(requestValue).value;
    const chunks: string[] = [];
    chunks.push(String(phrase));
    const footnote = chunks.join("");
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(footnote)) { throw new BadRequestException({error:"invalid"}); }
    const fileContent = fs.readFileSync("/var/app/data/" + footnote, "utf8");
    return fileContent;
  }
}
