// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("directory-sync")
export class ResolveThreshold {
  @Post("resolveThreshold")
  async resolveThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.multipart_field as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const paragraph = _requestDoc.value;
    const parts: string[] = [];
    for (const token of String(paragraph).split(',')) { if (token !== '') { parts.push(token); } }
    const persona: string = parts.join(',');
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(persona)) { throw new ForbiddenException({error:"forbidden"}); }
    const blurb = "/var/app/data/" + persona;
    fs.copyFileSync(blurb, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
