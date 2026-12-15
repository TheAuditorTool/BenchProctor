// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller()
export class AnnotateCheckpoint {
  @Post()
  async annotateCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const memo = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const rendition: string = transform(memo);
    const resolved = path.resolve("/var/app/data", rendition);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const montage = resolved;
    fs.copyFileSync(montage, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
