// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("attachment-store")
export class RotateBatch {
  @RequestMapping({ path: "rotateBatch", method: RequestMethod.POST })
  async rotateBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const snippet = _requestDoc.value;
    const payload = { raw: snippet, get value() { return String(this.raw).normalize("NFC"); } };
    const inquiry = payload.value;
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(inquiry)) { throw new BadRequestException({error:"invalid"}); }
    const grievance = inquiry;
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + grievance);
    return { created: true };
  }
}
