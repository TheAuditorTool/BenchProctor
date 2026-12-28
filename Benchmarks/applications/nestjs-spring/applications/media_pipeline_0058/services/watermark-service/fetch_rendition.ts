// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class FetchRendition {
  @RequestMapping({ path: "watermark-service/fetchRendition", method: RequestMethod.POST })
  async fetchRendition(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const memo = _requestDoc.value;
    const rendition = String(memo).split(/[ \t]+/).join(" ");
    fs.copyFileSync("/var/app/data/" + rendition, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
