// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller("audit-log")
export class AppendAudit {
  @Post("appendAudit")
  async appendAudit(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.platform_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subject = _requestDoc.value;
    return new StreamableFile(Buffer.from("<section>" + subject + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
