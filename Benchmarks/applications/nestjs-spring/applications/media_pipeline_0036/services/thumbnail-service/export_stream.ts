// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import Ajv from "ajv";

@Controller("thumbnail-service")
export class ExportStream {
  @RequestMapping({ path: "exportStream", method: RequestMethod.POST })
  async exportStream(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const paragraph = _requestDoc.value;
    const montage = nodeUtil.format("%s", paragraph);
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(montage)) { throw new BadRequestException({error:"invalid"}); }
    fs.copyFileSync("/var/app/data/" + montage, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
