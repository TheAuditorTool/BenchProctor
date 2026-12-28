// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class MergeSession {
  @Post()
  async mergeSession(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.multipart_field as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subtitle = _requestDoc.value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const persona: string = normalize(subtitle);
    fs.copyFileSync("/var/app/data/" + persona, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
