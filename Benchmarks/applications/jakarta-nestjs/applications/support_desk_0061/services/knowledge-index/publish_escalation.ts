// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class PublishEscalation {
  @RequestMapping({ path: "knowledge-index/publishEscalation", method: RequestMethod.POST })
  async publishEscalation(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const preface = _requestDoc.value;
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(preface) });
    const inquiry = options.value;
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + inquiry);
    return { created: true };
  }
}
