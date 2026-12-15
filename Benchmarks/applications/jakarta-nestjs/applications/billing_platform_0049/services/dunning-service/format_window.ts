// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("dunning-service")
export class FormatWindow {
  @RequestMapping({ path: "formatWindow", method: RequestMethod.POST })
  async formatWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const citation = _requestDoc.value;
    const _raw = citation;
    const dunning = (_raw && _raw.length > 0) ? _raw : 'default';
    const fileContent = fs.readFileSync("/var/app/data/" + dunning, "utf8");
    return fileContent;
  }
}
