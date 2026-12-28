// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller()
export class ExportReport {
  @Post()
  async exportReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const wording = _requestDoc.value;
    const [grievance] = String(wording).split(',');
    let inquiry = "";
    try { inquiry = fs.realpathSync(path.resolve("/var/app/data", grievance)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!inquiry.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.writeFileSync(inquiry, "data");
    return { created: true };
  }
}
