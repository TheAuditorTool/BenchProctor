// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class CompactRoster {
  @Post()
  async compactRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const remark = _requestDoc.value;
    const [rendition] = String(remark).split(',');
    fs.unlinkSync("/var/app/data/" + rendition);
    return { created: true };
  }
}
