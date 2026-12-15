// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("survey-service")
export class SendSurvey {
  @Post("sendSurvey")
  async sendSurvey(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.support_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subtitle = _requestDoc.value;
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(subtitle)) { throw new BadRequestException({error:"invalid"}); }
    const inquiry = subtitle;
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + inquiry);
    return { created: true };
  }
}
