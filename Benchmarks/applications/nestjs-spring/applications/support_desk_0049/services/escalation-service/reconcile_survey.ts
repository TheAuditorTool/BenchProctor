// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller()
export class ReconcileSurvey {
  @Post()
  async reconcileSurvey(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const passage = _requestDoc.value;
    const chunks: string[] = [];
    chunks.push(String(passage));
    const inquiry = chunks.join("");
    const grievance = path.resolve("/var/app/data", inquiry);
    if (!grievance.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.copyFileSync(grievance, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
