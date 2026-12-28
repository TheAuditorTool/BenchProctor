// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";
import Ajv from "ajv";

@Controller()
export class CollectRecord {
  @RequestMapping({ path: "upload-gateway/collectRecord", method: RequestMethod.POST })
  async collectRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const paragraph = _requestDoc.value;
    const montage = nodeUtil.format("%s", paragraph);
    const rendition = "/var/app/data/" + path.basename(montage);
    fs.unlinkSync(rendition);
    return { created: true };
  }
}
