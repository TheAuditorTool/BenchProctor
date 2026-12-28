// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller()
export class CompactSchedule {
  @Post()
  async compactSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const remark = _requestDoc.value;
    const grievance = Buffer.from(remark, "hex").toString();
    let verdict = "";
    try { verdict = fs.realpathSync(path.resolve("/var/app/data", grievance)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!verdict.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.renameSync("/var/app/uploads/incoming.part", verdict);
    return { created: true };
  }
}
