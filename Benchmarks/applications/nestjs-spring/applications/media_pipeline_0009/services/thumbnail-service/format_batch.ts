// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller({ path: "thumbnail-service", scope: Scope.DEFAULT })
export class FormatBatch {
  @Post("formatBatch")
  async formatBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const tagline = joi.string().validate(requestValue).value;
    const text: string = String(tagline);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const rendition: string = collected.join('');
    let montage = "";
    try { montage = fs.realpathSync(path.resolve("/var/app/data", rendition)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!montage.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.writeFileSync(montage, "data");
    return { created: true };
  }
}
