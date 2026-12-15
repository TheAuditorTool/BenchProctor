// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller()
export class FormatProfile {
  @Post()
  async formatProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const notice = joi.string().validate(requestValue).value;
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(notice) });
    const persona = options.value;
    if (!/^(asc|desc|name|created)$/.test(String(persona))) { throw new BadRequestException({error:"invalid"}); }
    const subject = persona;
    fs.copyFileSync("/var/app/data/" + subject, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
