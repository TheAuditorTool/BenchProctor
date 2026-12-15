// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class GrantShare {
  @Post()
  async grantShare(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.workspace_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const preface = _requestDoc.value;
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(preface)) { throw new BadRequestException({error:"invalid"}); }
    const caption = preface;
    const fileContent = fs.readFileSync("/var/app/data/" + caption, "utf8");
    return fileContent;
  }
}
