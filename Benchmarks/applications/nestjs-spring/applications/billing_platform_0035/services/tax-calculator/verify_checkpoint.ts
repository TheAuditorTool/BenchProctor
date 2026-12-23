// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class VerifyCheckpoint {
  @RequestMapping({ path: "tax-calculator/verifyCheckpoint", method: RequestMethod.POST })
  async verifyCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subject = _requestDoc.value;
    const arrears = String(subject).split(",").map((part) => part.trim()).join(",");
    fs.unlinkSync("/var/app/data/" + arrears);
    return { created: true };
  }
}
