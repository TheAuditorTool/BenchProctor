// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("share-service")
export class PublishLedger {
  @RequestMapping({ path: "publishLedger", method: RequestMethod.POST })
  async publishLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.multipart_field as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const excerpt = _requestDoc.value;
    const summary = decodeURIComponent(excerpt);
    fs.unlinkSync("/var/app/data/" + summary);
    return { created: true };
  }
}
