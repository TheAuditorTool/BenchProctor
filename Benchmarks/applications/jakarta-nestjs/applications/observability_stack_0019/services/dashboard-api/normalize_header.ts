// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller("dashboard-api")
export class NormalizeHeader {
  @Post("normalizeHeader")
  async normalizeHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const heading = joi.string().validate(requestValue).value;
    const fields = new Map([["value", String(heading)]]);
    const cohort = fields.get("value") ?? "";
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(cohort)) { throw new BadRequestException({error:"invalid"}); }
    const fileContent = fs.readFileSync("/var/app/data/" + cohort, "utf8");
    return fileContent;
  }
}
