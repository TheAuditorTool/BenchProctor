// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("mfa-service")
export class MergeRecord {
  @RequestMapping({ path: "mergeRecord", method: RequestMethod.POST })
  async mergeRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.multipart_field as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const excerpt = _requestDoc.value;
    const persona = decodeURIComponent(excerpt);
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(persona)) { throw new BadRequestException({error:"invalid"}); }
    const wording = persona;
    const fileContent = fs.readFileSync("/var/app/data/" + wording, "utf8");
    return fileContent;
  }
}
