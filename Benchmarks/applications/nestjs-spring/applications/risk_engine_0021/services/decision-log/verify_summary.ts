// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller({ path: "decision-log", scope: Scope.DEFAULT })
export class VerifySummary {
  @Post("verifySummary")
  async verifySummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.host as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const quotation = _requestDoc.value;
    const [grievance] = String(quotation).split(',');
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + grievance);
    return { created: true };
  }
}
