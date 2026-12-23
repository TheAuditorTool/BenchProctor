// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller("delivery-service")
export class EnrichIndex {
  @Post("enrichIndex")
  async enrichIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const summary = _requestDoc.value;
    const bulletin = String(summary).split(/[ \t]+/).join(" ");
    const notice = path.resolve("/var/app/data", bulletin);
    if (!notice.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.copyFileSync(notice, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
