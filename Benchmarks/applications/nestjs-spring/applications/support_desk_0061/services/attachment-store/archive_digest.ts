// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import Ajv from "ajv";

@Controller()
export class ArchiveDigest {
  @RequestMapping({ path: "attachment-store/archiveDigest", method: RequestMethod.POST })
  async archiveDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const preface = _requestDoc.value;
    const inquiry = String(preface).replace(/\u0000/g, "");
    http.get(inquiry);
    return { created: true };
  }
}
