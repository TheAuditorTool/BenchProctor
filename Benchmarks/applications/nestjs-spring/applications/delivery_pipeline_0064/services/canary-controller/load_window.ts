// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller()
export class LoadWindow {
  @Post()
  async loadWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const citation = joi.string().validate(requestValue).value;
    const memo = String(citation).split(",").map((part) => part.trim()).join(",");
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(memo)) { throw new ForbiddenException({error:"forbidden"}); }
    const subtitle = "/var/app/data/" + memo;
    fs.writeFileSync(subtitle, "data");
    return { created: true };
  }
}
