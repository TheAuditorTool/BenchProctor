// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class AuditBatch {
  @RequestMapping({ path: "catalog-api/auditBatch/:id", method: RequestMethod.POST })
  async auditBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const notice = _requestDoc.value;
    const parts: string[] = [];
    for (const token of String(notice).split(',')) { if (token !== '') { parts.push(token); } }
    const backorder: string = parts.join(',');
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(backorder)) { throw new ForbiddenException({error:"forbidden"}); }
    const restock = "/var/app/data/" + backorder;
    fs.renameSync("/var/app/uploads/incoming.part", restock);
    return { created: true };
  }
}
