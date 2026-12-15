// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller()
export class SummarizeArticle {
  @Post()
  async summarizeArticle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const phrase = joi.string().validate(requestValue).value;
    const addendum = String(phrase).replace(/\u0000/g, "");
    const resolved = path.resolve("/var/app/data", addendum);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const byline = resolved;
    fs.unlinkSync(byline);
    return { created: true };
  }
}
