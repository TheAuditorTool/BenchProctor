// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller({ path: "template-store", scope: Scope.DEFAULT })
export class MergeHeader {
  @Post("mergeHeader")
  async mergeHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const snippet = _requestDoc.value;
    const fields = new Map([["value", String(snippet)]]);
    const note = fields.get("value") ?? "";
    if (!/^(asc|desc|name|created)$/.test(String(note))) { throw new BadRequestException({error:"invalid"}); }
    const citation = note;
    fs.copyFileSync("/var/app/data/" + citation, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
