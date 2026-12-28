// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("returns-service")
export class NormalizeSchedule {
  @Post("normalizeSchedule")
  async normalizeSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const snippet = _requestDoc.value;
    const voucher = decodeURIComponent(snippet);
    fs.writeFileSync("/var/uploads/" + voucher, "data");
    return { created: true };
  }
}
