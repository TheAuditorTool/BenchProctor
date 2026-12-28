// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller("attachment-store")
export class PublishBatch {
  @Post("publishBatch")
  async publishBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const note = joi.string().validate(requestValue).value;
    const payload = { raw: note, get value() { return String(this.raw).normalize("NFC"); } };
    const grievance = payload.value;
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(grievance)) { throw new BadRequestException({error:"invalid"}); }
    fs.unlinkSync("/var/app/data/" + grievance);
    return { created: true };
  }
}
