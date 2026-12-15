// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";
import Ajv from "ajv";

@Controller()
export class PublishSnapshot {
  @RequestMapping({ path: "thumbnail-service/publishSnapshot", method: RequestMethod.POST })
  async publishSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.host as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const memo = _requestDoc.value;
    const rendition = nodeUtil.format("%s", memo);
    const montage = "/var/app/data/" + path.basename(rendition);
    fs.copyFileSync(montage, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
