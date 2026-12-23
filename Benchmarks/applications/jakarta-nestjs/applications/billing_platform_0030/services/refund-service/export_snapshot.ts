// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class ExportSnapshot {
  @Post()
  async exportSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const snippet = _requestDoc.value;
    const arrears = String(snippet).split(/[ \t]+/).join(" ");
    fs.copyFileSync("/var/app/data/" + arrears, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
