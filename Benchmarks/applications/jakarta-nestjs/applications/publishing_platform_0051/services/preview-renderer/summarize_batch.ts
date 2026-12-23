// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller({ path: "preview-renderer", scope: Scope.DEFAULT })
export class SummarizeBatch {
  @Post("summarizeBatch")
  async summarizeBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const note = _requestDoc.value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(note).split("\n").forEach(collect);
    const byline: string = lines.join("\n");
    const addendum = path.resolve("/var/app/data", byline);
    if (!addendum.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.renameSync("/var/app/uploads/incoming.part", addendum);
    return { created: true };
  }
}
