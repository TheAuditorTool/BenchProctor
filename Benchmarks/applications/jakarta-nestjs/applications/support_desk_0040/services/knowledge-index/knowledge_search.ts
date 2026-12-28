// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class SearchKnowledge {
  @Post()
  async searchKnowledge(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.support_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const preface = _requestDoc.value;
    fs.copyFileSync("/var/app/data/" + preface, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
