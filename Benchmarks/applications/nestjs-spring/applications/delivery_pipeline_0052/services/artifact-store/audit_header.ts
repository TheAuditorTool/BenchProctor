// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class AuditHeader {
  @RequestMapping({ path: "artifact-store/auditHeader", method: RequestMethod.POST })
  async auditHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const synopsis = _requestDoc.value;
    let citation;
    try { citation = JSON.parse(synopsis).value || synopsis; }
    catch (e) { citation = synopsis; }
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + citation);
    return { created: true };
  }
}
