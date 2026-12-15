// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller()
export class EnrichDigest {
  @Post()
  async enrichDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const remark = joi.string().validate(requestValue).value;
    const chunks: string[] = [];
    chunks.push(String(remark));
    const headline = chunks.join("");
    const resolved = path.resolve("/var/app/data", headline);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const caption = resolved;
    const fileContent = fs.readFileSync(caption, "utf8");
    return fileContent;
  }
}
