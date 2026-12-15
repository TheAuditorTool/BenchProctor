// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller("metrics-ingest")
export class FormatReceipt {
  @Post("formatReceipt")
  async formatReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const headline = _requestDoc.value;
    const [cohort] = String(headline).split(',');
    if (!["ls", "cat", "date", "whoami"].includes(cohort)) { throw new ForbiddenException({error:'forbidden'}); }
    const gauge = cohort;
    childProcess.spawn("echo " + gauge, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
