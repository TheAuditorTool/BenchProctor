// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class ValidateDigest {
  @Post()
  async validateDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const synopsis = _requestDoc.value;
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(synopsis)) { throw new BadRequestException({error:"invalid"}); }
    const note = synopsis;
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + note);
    return { created: true };
  }
}
